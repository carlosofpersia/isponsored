import { Component, OnInit } from '@angular/core';

import { BarcodeScanner ,BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { NavController } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';

@Component({
  selector: 'app-barcode',
  templateUrl: './barcode.page.html',
  styleUrls: ['./barcode.page.scss'],
})
export class BarcodePage implements OnInit {

  public scanData: any;
  public encodeData: string;
  public encodedData: {};
  public options: BarcodeScannerOptions;
  public urlImage: any;
  
  constructor(public barcodeScanner: BarcodeScanner
    , public urlService: UrlService
    , private navController: NavController) {

    this.encodeData = "https://luzicity.com.br/";
    this.options = {
      showTorchButton: true,// or false
      resultDisplayDuration: 100
    }
  }

  ngOnInit() {}

  onScan() {
    this.options = {
        prompt : "Scan your barcode "
    }
    this.barcodeScanner.scan(this.options).then((barcodeData: any) => {

        console.log(barcodeData);
        this.scanData = barcodeData;
        this.urlService.presentAlert('Dados:', barcodeData.text + " - " + barcodeData.format);
    }, (err: any) => {
        console.log("Error occured : " + err);
    });
  }

  onEncodeText(){
    console.log('onEncodeText');
    this.barcodeScanner.encode(this.barcodeScanner.Encode.TEXT_TYPE,this.encodeData)
    .then((encodedData: any) => {

      this.urlImage = encodedData.file;
        console.log(JSON.stringify(encodedData));
        this.encodedData = encodedData;
        this.urlService.presentAlert('Dados:', JSON.stringify(encodedData));
    }, (err: any) => {
        console.log("Error occured: " + err);
    }), () => {
      console.log("VOOU: ");
    };                 
  }

  onVoltar() {
    this.navController.navigateRoot('login');
  }
}
