
import { BarcodeScanner, BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
  })

export class BarcodeService {

    public scanData: any;
    public scanDataManual: string;
    public encodeData: string;
    public encodedData: {};

    public options: BarcodeScannerOptions = {
        prompt : "Scan your barcode ",
        showFlipCameraButton : true,
        showTorchButton : true,
        resultDisplayDuration: 100
    }

    constructor() {

    }

}
