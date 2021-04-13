
import { BarcodeScanner, BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
  })

export class BarcodeService {

    public scanData: any;
    public encodeData: string;
    public encodedData: {};

    public options: BarcodeScannerOptions = {
        prompt : "Scan your barcode ",
        preferFrontCamera : true,
        showFlipCameraButton : true,
        showTorchButton : true,
        torchOn: true,
        resultDisplayDuration: 500, // Android, display scanned text for X ms. 0 suppresses it entirely, default 1500
        formats : "CODABAR, QR_CODE,PDF_417", // default: all but PDF_417 and RSS_EXPANDED
        orientation : "landscape", // Android only (portrait|landscape), default unset so it rotates with the device
        disableAnimations : true, // iOS
        disableSuccessBeep: false // iOS and Android
    }

    constructor() {

    }

    


}
