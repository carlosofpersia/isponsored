import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';
import { Capacitor } from '@capacitor/core';
import { Storage } from '@ionic/storage';
import { UrlService } from './url.service';

export interface CapturedPhoto {
  photo: string;
  cdPhoto: number;
  isPhotoCapa: boolean;
  pathFull: string;
  cdImagem: string;
  cdProduto: string;
}

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  public indexPhotoCapa: any = 0;
  public arrPhoto: CapturedPhoto[] = [];

  public photo: CapturedPhoto = {
    photo: '',
    cdPhoto: '',
    isPhotoCapa: false,
    pathFull: '',
    cdImagem: '',
    cdProduto: ''
  } as any;

  constructor(
    private storage: Storage,
    private urlService: UrlService
  ) {
    this.arrPhoto = [];
  }

  onTakePicture(): Promise<CapturedPhoto> {
    if (Capacitor.getPlatform() === 'web') {
      return this.captureWebCamera();
    }

    return this.captureNative({
      source: CameraSource.Camera,
      allowEditing: false,
      saveToGallery: true
    });
  }

  onGaleryPicture(): Promise<CapturedPhoto> {
    if (Capacitor.getPlatform() === 'web') {
      return this.pickWebFile();
    }

    return this.captureNative({
      source: CameraSource.Photos,
      allowEditing: true,
      width: 640,
      height: 640
    });
  }

  private async captureNative(options: {
    source: CameraSource;
    allowEditing: boolean;
    saveToGallery?: boolean;
    width?: number;
    height?: number;
  }): Promise<CapturedPhoto> {
    const image = await Camera.getPhoto({
      quality: 75,
      resultType: CameraResultType.Base64,
      source: options.source,
      allowEditing: options.allowEditing,
      saveToGallery: options.saveToGallery ?? false,
      width: options.width,
      height: options.height
    });

    return this.fillArrPhoto(image);
  }

  private captureWebCamera(): Promise<CapturedPhoto> {
    return new Promise((resolve, reject) => {
      let stopped = false;
      let stream: MediaStream | null = null;

      const overlay = document.createElement('div');
      overlay.className = 'photo-camera-overlay';
      overlay.innerHTML = `
        <video class="photo-camera-video" autoplay muted playsinline></video>
        <div class="photo-camera-controls">
          <button type="button" class="photo-camera-cancel">Cancelar</button>
          <button type="button" class="photo-camera-capture" aria-label="Capturar foto"></button>
        </div>
      `;

      const videoEl = overlay.querySelector('.photo-camera-video') as HTMLVideoElement;
      const stop = () => {
        if (stopped) {
          return;
        }
        stopped = true;
        stream?.getTracks().forEach((track) => track.stop());
        stream = null;
        overlay.remove();
        document.body.classList.remove('photo-camera-active');
        document.body.style.overflow = '';
      };

      const onCancel = () => {
        stop();
        reject(new Error('Captura cancelada.'));
      };

      overlay.querySelector('.photo-camera-cancel')?.addEventListener('click', onCancel);
      overlay.querySelector('.photo-camera-capture')?.addEventListener('click', () => {
        if (!videoEl.videoWidth || !videoEl.videoHeight) {
          return;
        }

        const canvas = document.createElement('canvas');
        canvas.width = videoEl.videoWidth;
        canvas.height = videoEl.videoHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          stop();
          reject(new Error('Não foi possível capturar a foto.'));
          return;
        }

        ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.75);
        const base64 = dataUrl.split(',')[1] || '';

        stop();
        resolve(this.fillArrPhoto({
          base64String: base64,
          format: 'jpeg'
        } as Photo));
      });

      document.body.classList.add('photo-camera-active');
      document.body.style.overflow = 'hidden';
      document.body.appendChild(overlay);

      if (!navigator.mediaDevices?.getUserMedia) {
        stop();
        reject(new Error('Câmera indisponível neste navegador.'));
        return;
      }

      navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'user' },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        },
        audio: false
      }).then((mediaStream) => {
        if (stopped) {
          mediaStream.getTracks().forEach((track) => track.stop());
          return;
        }

        stream = mediaStream;
        videoEl.srcObject = mediaStream;
        videoEl.playsInline = true;
        videoEl.setAttribute('playsinline', 'true');
        videoEl.setAttribute('webkit-playsinline', 'true');

        return videoEl.play().catch(() => undefined);
      }).catch(() => {
        stop();
        reject(new Error('Não foi possível acessar a câmera. Verifique as permissões do navegador.'));
      });
    });
  }

  private pickWebFile(): Promise<CapturedPhoto> {
    return new Promise((resolve, reject) => {
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.multiple = false;

      input.onchange = async () => {
        const file = input.files?.[0];
        input.remove();

        if (!file) {
          reject(new Error('Nenhuma imagem selecionada.'));
          return;
        }

        try {
          const base64 = await this.fileToBase64(file);
          const format = file.type.split('/')[1] || 'jpeg';
          resolve(this.fillArrPhoto({
            base64String: base64,
            format
          } as Photo));
        } catch (error) {
          reject(error);
        }
      };

      document.body.appendChild(input);
      input.click();
    });
  }

  private fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        const base64 = result.includes(',') ? result.split(',')[1] : result;
        resolve(base64);
      };
      reader.onerror = () => reject(new Error('Falha ao ler a imagem selecionada.'));
      reader.readAsDataURL(file);
    });
  }

  private fillArrPhoto(image: Photo): CapturedPhoto {
    const format = image.format || 'jpeg';
    const base64 = image.base64String || '';
    const fileEncode = `data:image/${format};base64,${base64}`;
    const cdPhoto = this.arrPhoto.length + 1;
    let cdPhotoCapa = 0;

    if (this.arrPhoto.length > 0 && this.indexPhotoCapa != null) {
      cdPhotoCapa = this.arrPhoto[this.indexPhotoCapa].cdPhoto;
    } else {
      this.indexPhotoCapa = this.arrPhoto.length;
    }

    this.photo = {
      photo: fileEncode,
      cdPhoto,
      isPhotoCapa: cdPhotoCapa === cdPhoto,
      pathFull: '',
      cdImagem: '',
      cdProduto: ''
    };

    this.arrPhoto.push(this.photo);
    return this.photo;
  }

  async onTrashPicture(index: any) {
    (index === this.indexPhotoCapa) ? this.indexPhotoCapa = null : null;
    this.arrPhoto.splice(index, 1);
  }

  async onCapaProduto(indexPhotoCapa: any) {
    this.arrPhoto.forEach((element: CapturedPhoto) => {
      element.isPhotoCapa = false;
    });
    this.indexPhotoCapa = indexPhotoCapa;
    this.arrPhoto[indexPhotoCapa].isPhotoCapa = true;
  }
}
