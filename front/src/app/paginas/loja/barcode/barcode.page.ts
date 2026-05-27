import { Component, OnInit } from '@angular/core';

import { NavController } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';
import { LojaService } from '../loja.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { UtilsService } from 'src/app/provider/utils.service';
import { PagSeguroService } from 'src/app/provider/pag-seguro.service';
import { BarcodeService, BarcodeScannerOptions } from 'src/app/provider/barcode.service';

@Component({
  selector: 'app-barcode',
  templateUrl: './barcode.page.html',
  styleUrls: ['./barcode.page.scss'],
})
export class BarcodePage implements OnInit {

  public scanData: any;
  public scanDataManual: string;
  public encodeData: string;
  public encodedData: {};
  public options: BarcodeScannerOptions;

  public objPedidos: any = {};
  public listProdutos: any[] = [];

  public pagSeguro: any = {
    vlSaldoLiquidoBr: UtilsService.getEnToBr('' + this.pagSeguroService.vlSaldoLiquido)
  }

  public urlFull: any = this.lojaService.urlService.getUrl();

  constructor(public lojaService: LojaService
    , public barcodeService: BarcodeService
    , private pagSeguroService: PagSeguroService
    , private passIdService: PassIdService
    , private navController: NavController) {

    this.pagSeguro.data = this.pagSeguroService.pagSeguro;

    this.objPedidos.vlTotalBr = 0;
    this.objPedidos.vlTotal = 0;
    this.encodeData = "https://luzicity.com.br/";
    this.options = {
      showTorchButton: true,// or false
      resultDisplayDuration: 100
    }
  }

  async ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      if (this.pagSeguroService.pagSeguro != null
        && this.pagSeguroService.pagSeguro.listProdutosBarcode != null) {
        this.listProdutos = this.pagSeguroService.pagSeguro.listProdutosBarcode;
        this.objPedidos.vlTotal = this.pagSeguroService.pagSeguro.vlTotal;
      }

      const manual = this.barcodeService.scanDataManual;
      if (manual != null && String(manual).trim().length > 0) {
        this.onScanManual(manual);
      } else {
        this.barcodeService.scanDataManual = null;
        this.onScan();
      }
    }
  }

  async onScan() {
    this.options = {
      prompt: "Escaneie o produto."
    }
    this.barcodeService.scan(this.options).then((barcodeData: any) => {

      console.log(barcodeData);
      this.scanData = barcodeData;

      if (barcodeData?.cancelled || !barcodeData?.text) {
        return;
      }

      let data: any = {};
      data.nuCodigoBarras = barcodeData.text;
      this.servicoObterCodigoBarras(data);
    }, (err: any) => {
      console.log("Error occured : " + err);
    });
  }

  async onScanManual(nuCodigoBarras: any) {
    const code = nuCodigoBarras != null ? String(nuCodigoBarras).trim() : '';
    if (!code) {
      return;
    }

    console.log('onScanManual: ' + code);
    const data: any = { nuCodigoBarras: code };
    this.servicoObterCodigoBarras(data);
  }

  async onRepetePedido(index: number, produto: any) {
    this.somarPedidoValorTotal(produto);
    this.listProdutos.push(produto);
    this.pagSeguroService.pagSeguro.listProdutosBarcode = this.listProdutos;
  }

  async onDelete(index: number, vlProduto: number) {
    const alertResult = await this.lojaService.urlService.presentAlertConfirm(
      'Deseja realmente excluir o produto do seu carrinho de compras?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {
      if (data.data === true) {

        this.subtrairPedidoValorTotal(vlProduto);
        this.listProdutos.splice(index, 1);
        this.pagSeguroService.pagSeguro.listProdutosBarcode = this.listProdutos;
        this.lojaService.urlService.presentAlert(
          'Atenção', 'Produto retirado da lista de compras');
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
  onEncodeText() {

    console.log('onEncodeText');
    this.barcodeService.encode(this.barcodeService.Encode.TEXT_TYPE, this.encodeData)
      .then((encodedData: any) => {
        console.log(encodedData);
        this.encodedData = encodedData;
        this.lojaService.urlService.presentAlert('Dados:', encodedData.file);
      })
      .catch((err: any) => {
        console.log("Error occured: " + err);
      });
  }

  async onEfetuarPagamento(vlTotal: number) {

    if( this.listProdutos == undefined || (this.listProdutos.length <= 0) ) {
      this.lojaService.urlService.presentAlert('Atenção!', 'Informe pelo menos um produto.');
      return;
    }

    this.pagSeguroService.cleanAndInit(false);

    console.log(vlTotal);
    console.log(this.pagSeguroService.vlSaldoLiquido);

    this.pagSeguroService.pagSeguro.servico.isBarcode = true;
    this.pagSeguroService.pagSeguro.servico.isLoja = false;
    this.pagSeguroService.pagSeguro.servico.isCarteira = false;

    this.pagSeguroService.pagSeguro.isActive = true;

    this.pagSeguroService.pagSeguro.vlTotal = vlTotal;
    this.pagSeguroService.pagSeguro.vlTotalAux = vlTotal;
    this.pagSeguroService.pagSeguro.vlTotalFrete = 0;

    this.pagSeguroService.pagSeguro.listProdutosBarcode = this.listProdutos;

    this.navController.navigateForward('carteira/compras');
  }

  private somarPedidoValorTotal(data: any): void {

    if (data.vlPromocional > 0) {
      this.objPedidos.vlTotal = this.objPedidos.vlTotal + data.vlPromocional;
    } else {
      this.objPedidos.vlTotal = this.objPedidos.vlTotal + data.vlProduto;
    }
    this.objPedidos.vlTotalBr = UtilsService.getEnToBr(parseFloat(this.objPedidos.vlTotal));
    this.pagSeguroService.pagSeguro.vlTotal = this.objPedidos.vlTotal;
  }

  private subtrairPedidoValorTotal(vlProduto: number): void {
    this.objPedidos.vlTotal = this.objPedidos.vlTotal - vlProduto;
    this.objPedidos.vlTotalBr = UtilsService.getEnToBr(parseFloat(this.objPedidos.vlTotal));
    this.pagSeguroService.pagSeguro.vlTotal = this.objPedidos.vlTotal;
  }

  private servicoObterCodigoBarras(data: any): void {
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;
    const url: string = this.lojaService.urlService.getUrl() + 'barcode/produto-barcode/cd-usuario/' + data.cdUsuario;
    this.lojaService.http.post(url, data).subscribe((objResult: any) => {

      console.log(objResult);

      if (objResult.success == true) {
        (objResult.data).vlProdutoBr = UtilsService.getEnToBr(parseFloat((objResult.data).vlProduto));
        (objResult.data).vlFreteBr = UtilsService.getEnToBr(parseFloat((objResult.data).vlFrete));
        (objResult.data).vlPromocionalBr = UtilsService.getEnToBr(parseFloat((objResult.data).vlPromocional));

        this.somarPedidoValorTotal(objResult.data);
        this.listProdutos.push(objResult.data);
        this.pagSeguroService.pagSeguro.listProdutosBarcode = this.listProdutos;
        // this.lojaService.urlService.presentAlert(objResult.data.status, objResult.message);
        // return this.navController.navigateRoot('carteira-saldo');
      } else {
        this.lojaService.urlService.presentAlert('Atenção!', objResult.message);
      }
    }, (objError: any) => {
      this.lojaService.urlService.presentAlert('Error!', objError.message);
    }, () => {

      console.log('servicoObterCodigoBarras.finally');
      this.barcodeService.scanDataManual = null;
      this.scanDataManual = null;
    });
  }

}
