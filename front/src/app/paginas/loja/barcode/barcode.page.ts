import { Component, OnInit } from '@angular/core';

import { BarcodeScanner ,BarcodeScannerOptions } from '@ionic-native/barcode-scanner/ngx';
import { NavController } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';
import { LojaService } from '../loja.service';
import { PassIdService } from 'src/app/provider/pass-id.service';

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

  public listPedidos: any[] = [];
  public listProdutos: any[] = [];

  public urlFull: any = this.lojaService.urlService.getUrl();
  
  constructor(public barcodeScanner: BarcodeScanner
    , public lojaService: LojaService
    , private passIdService: PassIdService
    , private navController: NavController) {

    this.encodeData = "https://luzicity.com.br/";
    this.options = {
      showTorchButton: true,// or false
      resultDisplayDuration: 100
    }
  }

  ngOnInit() {
    this.onScan();
  }

  async onScan() {
    this.options = {
        prompt : "Escaneie o produto."
    }
    this.barcodeScanner.scan(this.options).then((barcodeData: any) => {

        console.log(barcodeData);
        this.scanData = barcodeData;

        let data: any = {};
        data.cdUsuario = this.passIdService.getPassId().cdUsuario;
        data.nuCodigoBarras = barcodeData.text;

        const url: string = this.lojaService.urlService.getUrl() + 'barcode/add-produto-barcode/cd-usuario/' + data.cdUsuario;
        this.lojaService.http.post(url, data).subscribe((objResult: any) => {

          console.log(objResult);

          if (objResult.success == true) {

            this.listPedidos.push(objResult.data);

            // this.lojaService.urlService.presentAlert(objResult.data.status, objResult.message);
            // return this.navController.navigateRoot('carteira-saldo');
          } else {
            this.lojaService.urlService.presentAlert('Atenção!', objResult.message);
          }
        },
          (objResult: any) => {
            this.lojaService.urlService.presentAlert('Error!', objResult.message);
          }, () => {
  
          });
        // this.urlService.presentAlert('Dados:', barcodeData.text + " - " + barcodeData.format);
    }, (err: any) => {
        console.log("Error occured : " + err);
    });
  }

  async onDelete(index: number) {
    const alertResult = await this.lojaService.urlService.presentAlertConfirm('Deseja realmente excluir o produto do seu carrinho de compras?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {
      if (data.data === true) {
        this.listPedidos.splice(index, 1);
        this.lojaService.urlService.presentAlert('Atenção', 'Produto retirado do carrinho de compras');
      }
    });
  }

  /* 
    <h5>Click To Generate QR Code</h5>
    <ion-item>
      <ion-input type="text" [(ngModel)]="encodeData"></ion-input>
    </ion-item>
    <ion-item>
      <ion-button color="secondary" (click)="onEncodeText()">Encode Text</ion-button>
    </ion-item>
    */
  onEncodeText(){

    console.log('onEncodeText');
    this.barcodeScanner.encode(this.barcodeScanner.Encode.TEXT_TYPE,this.encodeData)
    .then((encodedData: any) => {
      console.log(encodedData);
      this.encodedData = encodedData;
      this.lojaService.urlService.presentAlert('Dados:', encodedData.file);
    }, (err: any) => {
        console.log("Error occured: " + err);
    }), () => {
      console.log("VOOU: ");
    };                 
  }



}
