import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { PassIdService } from '../../provider/pass-id.service';
import { PagSeguroService } from '../../provider/pag-seguro.service';
import { UtilsService } from '../../provider/utils.service';
import { UrlService } from 'src/app/provider/url.service';
import { BarcodeService } from 'src/app/provider/barcode.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {

  public urlFull: any = this.urlService.getUrl();

  public scanDataManual: string;
  public encodeData: string;
  public encodedData: {};

  public usuario: {
    noNome: string,
    txSobremim: string
  } = {
    noNome: '',
    txSobremim: ''
  };

  public pagSeguro: {
    vlSaldoLiquido: any
  };

  constructor(
    public navController: NavController,
    private passIdService: PassIdService,
    private urlService: UrlService,
    public barcodeService: BarcodeService,
    private pagSeguroService: PagSeguroService
  ) {
    this.pagSeguro = {
      vlSaldoLiquido: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido)
    };
  }

  ngOnInit() {
    console.log(this.passIdService.isLogin());
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.usuario.noNome = this.passIdService.getPassId().noNome;
      this.usuario.txSobremim = this.passIdService.getPassId().txSobremim;
      console.log(this.pagSeguro.vlSaldoLiquido);
      // this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido);
    }
  }

  onEncodeText() {
    console.log('onEncodeText');
    this.barcodeService.encode(this.barcodeService.Encode.TEXT_TYPE, this.usuario.noNome)
      .then((encodedData: any) => {
        console.log(encodedData);
        this.encodedData = encodedData;
      })
      .catch((err: any) => {
        console.log("Error occured: " + err);
      });
  }

  onAddFundos() {
    this.navController.navigateRoot('carteira');
  }

  onVitrineLoja() {
    this.navController.navigateRoot('vitrine-loja/empresa/all');
  }

  onSalvaNoix() {
    this.navController.navigateRoot('campanhas-tabs/salva-noix');
  }

  onMeSalva() {
    this.navController.navigateRoot('campanhas-tabs/me-salva');
  }

  onMeusPedidos() {
    this.navController.navigateRoot('campanhas-tabs/meus-pedidos');
  }
  
  onListVlTotalStatus() {
    this.navController.navigateRoot('carteira-saldo');
  }

  onBarcode() {
    this.navController.navigateRoot('loja/barcode');
  }

  onBarcodeManual() {

    this.barcodeService.scanDataManual = this.scanDataManual;
    this.navController.navigateRoot('loja/barcode', {});
  }

}
