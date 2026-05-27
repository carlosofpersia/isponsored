import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import {
  BarcodeScanner as CapBarcodeScanner,
  SupportedFormat
} from '@capacitor-community/barcode-scanner';
import { BrowserMultiFormatReader } from '@zxing/browser';
import {
  ChecksumException,
  FormatException,
  NotFoundException
} from '@zxing/library';
import * as QRCode from 'qrcode';

export interface BarcodeScannerOptions {
  prompt?: string;
  showFlipCameraButton?: boolean;
  showTorchButton?: boolean;
  resultDisplayDuration?: number;
  formats?: string;
}

export interface BarcodeResult {
  text: string;
  format: string;
  cancelled: boolean;
}

export interface EncodeResult {
  file: string;
}

export const BarcodeEncodeType = {
  TEXT_TYPE: 'TEXT_TYPE',
  EMAIL_TYPE: 'EMAIL_TYPE',
  PHONE_TYPE: 'PHONE_TYPE',
  SMS_TYPE: 'SMS_TYPE'
};

@Injectable({
  providedIn: 'root'
})
export class BarcodeService {

  public scanData: any;
  public scanDataManual: string;
  public encodeData: string;
  public encodedData: {};

  public options: BarcodeScannerOptions = {
    prompt: 'Scan your barcode ',
    showFlipCameraButton: true,
    showTorchButton: true,
    resultDisplayDuration: 100
  };

  public Encode = BarcodeEncodeType;

  constructor() {}

  public async scan(options?: BarcodeScannerOptions): Promise<BarcodeResult> {
    const platform = Capacitor.getPlatform();
    if (platform === 'android' || platform === 'ios') {
      return this.scanNative(options);
    }
    return this.scanWeb(options);
  }

  public async encode(_type: string, data: string): Promise<EncodeResult> {
    const dataUrl = await QRCode.toDataURL(data, { width: 320, margin: 2 });
    return { file: dataUrl };
  }

  private async scanNative(_options?: BarcodeScannerOptions): Promise<BarcodeResult> {
    const status = await CapBarcodeScanner.checkPermission({ force: true });
    if (!status.granted) {
      throw new Error('Permissão de câmera negada.');
    }

    await CapBarcodeScanner.hideBackground();
    document.body.classList.add('barcode-scanner-active');

    try {
      const result = await CapBarcodeScanner.startScan({
        targetedFormats: [
          SupportedFormat.QR_CODE,
          SupportedFormat.EAN_13,
          SupportedFormat.EAN_8,
          SupportedFormat.UPC_A,
          SupportedFormat.UPC_E,
          SupportedFormat.CODE_128,
          SupportedFormat.CODE_39,
          SupportedFormat.ITF
        ]
      });

      return {
        text: result?.content || '',
        format: (result as any)?.format || '',
        cancelled: !result?.hasContent
      };
    } finally {
      try { await CapBarcodeScanner.showBackground(); } catch (_) {}
      try { await CapBarcodeScanner.stopScan(); } catch (_) {}
      document.body.classList.remove('barcode-scanner-active');
    }
  }

  private async scanWeb(options?: BarcodeScannerOptions): Promise<BarcodeResult> {
    const overlay = this.buildWebOverlay(options?.prompt || 'Aponte para o código');
    const videoEl = overlay.querySelector('.bcs-video') as HTMLVideoElement;
    const statusEl = overlay.querySelector('.bcs-status') as HTMLElement;
    const reader = new BrowserMultiFormatReader();
    let stopped = false;
    let scanControls: { stop: () => void } | null = null;

    const stop = () => {
      if (stopped) return;
      stopped = true;
      try { scanControls?.stop(); } catch (_) {}
      try {
        const stream = videoEl?.srcObject as MediaStream | null;
        stream?.getTracks().forEach(t => t.stop());
        if (videoEl) videoEl.srcObject = null;
      } catch (_) {}
      try { overlay.remove(); } catch (_) {}
      document.body.style.overflow = '';
    };

    document.body.style.overflow = 'hidden';

    return new Promise<BarcodeResult>((resolve, reject) => {
      overlay.querySelector('.bcs-cancel')?.addEventListener('click', () => {
        stop();
        resolve({ text: '', format: '', cancelled: true });
      });

      overlay.querySelector('.bcs-manual')?.addEventListener('click', () => {
        const value = prompt('Digite o código manualmente:');
        stop();
        if (value && value.trim().length > 0) {
          resolve({ text: value.trim(), format: 'MANUAL', cancelled: false });
        } else {
          resolve({ text: '', format: '', cancelled: true });
        }
      });

      const startDecoding = () => {
        if (statusEl) statusEl.textContent = 'Aponte o código para o quadro';
        scanControls = reader.scan(videoEl, (result, err, controls) => {
          if (controls && !scanControls) {
            scanControls = controls;
          }

          if (result && !stopped) {
            stop();
            resolve({
              text: result.getText(),
              format: result.getBarcodeFormat()?.toString() || '',
              cancelled: false
            });
            return;
          }

          if (err && !this.isTransientScanError(err) && !stopped) {
            stop();
            reject(err);
          }
        });
      };

      this.startWebCamera(videoEl, statusEl).then(() => {
        if (!stopped) startDecoding();
      }).catch(() => {
        stop();
        reject(new Error('Não foi possível acessar a câmera. Verifique as permissões do navegador.'));
      });
    });
  }

  private async startWebCamera(videoEl: HTMLVideoElement, statusEl?: HTMLElement): Promise<void> {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('Camera API indisponível');
    }

    if (statusEl) statusEl.textContent = 'Iniciando câmera...';

    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: { ideal: 'environment' },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    });

    videoEl.srcObject = stream;
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.setAttribute('playsinline', 'true');
    videoEl.setAttribute('webkit-playsinline', 'true');

    await new Promise<void>((resolve, reject) => {
      const timeout = setTimeout(() => reject(new Error('Timeout câmera')), 15000);

      const onReady = () => {
        clearTimeout(timeout);
        if (videoEl.paused) {
          videoEl.play().then(() => resolve()).catch(reject);
        } else {
          resolve();
        }
      };

      if (videoEl.readyState >= 1) {
        onReady();
      } else {
        videoEl.onloadedmetadata = () => onReady();
      }
    });
  }

  private isTransientScanError(err: any): boolean {
    if (!err) {
      return false;
    }

    if (
      err instanceof NotFoundException
      || err instanceof ChecksumException
      || err instanceof FormatException
    ) {
      return true;
    }

    const kind = typeof err.getKind === 'function' ? err.getKind() : '';
    if (kind === 'NotFoundException' || kind === 'ChecksumException' || kind === 'FormatException') {
      return true;
    }

    const message = String(err.message || err);
    return message.includes('No MultiFormat Readers were able to detect the code');
  }

  private buildWebOverlay(promptText: string): HTMLElement {
    const overlay = document.createElement('div');
    overlay.className = 'bcs-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:2147483647;background:#000;overflow:hidden;';
    overlay.innerHTML = `
      <video class="bcs-video" autoplay playsinline muted></video>
      <div class="bcs-shade">
        <div class="bcs-shade-panel bcs-shade-top"></div>
        <div class="bcs-shade-row">
          <div class="bcs-shade-panel bcs-shade-side"></div>
          <div class="bcs-scan-window"></div>
          <div class="bcs-shade-panel bcs-shade-side"></div>
        </div>
        <div class="bcs-shade-panel bcs-shade-bottom"></div>
      </div>
      <div class="bcs-header">
        <span>${promptText}</span>
        <button class="bcs-cancel" type="button" aria-label="Fechar">&times;</button>
      </div>
      <p class="bcs-status">Iniciando câmera...</p>
      <div class="bcs-footer">
        <button class="bcs-manual" type="button">Digitar manualmente</button>
      </div>
    `;

    const videoEl = overlay.querySelector('.bcs-video') as HTMLVideoElement;
    videoEl.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;object-fit:cover;background:#000;z-index:1;';

    const styleId = 'bcs-overlay-style';
    let style = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!style) {
      style = document.createElement('style');
      style.id = styleId;
      document.head.appendChild(style);
    }
    style.textContent = `
      .bcs-overlay .bcs-shade {
        position: absolute;
        inset: 0;
        z-index: 2;
        display: flex;
        flex-direction: column;
        pointer-events: none;
      }
      .bcs-overlay .bcs-shade-panel {
        background: #000;
        flex-shrink: 0;
      }
      .bcs-overlay .bcs-shade-top {
        height: 18vh;
        min-height: 64px;
      }
      .bcs-overlay .bcs-shade-bottom {
        flex: 1;
      }
      .bcs-overlay .bcs-shade-row {
        display: flex;
        align-items: stretch;
      }
      .bcs-overlay .bcs-shade-side {
        flex: 1;
      }
      .bcs-overlay .bcs-scan-window {
        width: min(72vw, 280px);
        height: min(72vw, 280px);
        border: 2px solid #fff;
        border-radius: 8px;
        background: transparent;
        flex-shrink: 0;
      }
      .bcs-overlay .bcs-header {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 16px 20px;
        padding-top: max(16px, env(safe-area-inset-top));
        color: #fff;
        font-weight: 600;
        pointer-events: auto;
      }
      .bcs-overlay .bcs-cancel {
        background: rgba(255,255,255,0.2);
        border: 0;
        color: #fff;
        font-size: 22px;
        line-height: 1;
        cursor: pointer;
        width: 36px;
        height: 36px;
        border-radius: 50%;
      }
      .bcs-overlay .bcs-status {
        position: absolute;
        left: 0;
        right: 0;
        top: calc(18vh + min(72vw, 280px) + 8px);
        z-index: 3;
        margin: 0;
        text-align: center;
        color: #fff;
        font-size: 14px;
        pointer-events: none;
      }
      .bcs-overlay .bcs-footer {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        z-index: 3;
        display: flex;
        justify-content: center;
        padding: 16px 20px;
        padding-bottom: max(16px, env(safe-area-inset-bottom));
        pointer-events: auto;
      }
      .bcs-overlay .bcs-manual {
        background: #fff;
        color: #111;
        border: 0;
        font-size: 14px;
        cursor: pointer;
        padding: 10px 18px;
        border-radius: 20px;
        font-weight: 600;
      }
    `;

    document.documentElement.appendChild(overlay);
    return overlay;
  }
}
