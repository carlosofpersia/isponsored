import { Component, OnInit } from '@angular/core';
import { NavController, ModalController, Platform } from '@ionic/angular';
import { PassIdService } from '../../../provider/pass-id.service';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';
import { CarteiraService } from '../carteira.service';
import { map } from 'rxjs/operators';
import { File } from '@ionic-native/file/ngx';
import { FileOpener } from '@ionic-native/file-opener/ngx';

import { FileTransfer, FileUploadOptions, FileTransferObject } from '@ionic-native/file-transfer/ngx';

import { DocumentViewer, DocumentViewerOptions } from '@ionic-native/document-viewer/ngx';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

import { InAppBrowser, InAppBrowserOptions } from '@ionic-native/in-app-browser/ngx';

@Component({
  selector: 'app-saldo',
  templateUrl: './saldo.page.html',
  styleUrls: ['./saldo.page.scss'],
})
export class SaldoPage implements OnInit {

  vlTotalStatusLength: number;
  listVlTotalStatus: any[];

  pagSeguro: {
    vlSaldoLiquido: any
  };

  private optionsPDF: InAppBrowserOptions = {
    location : 'yes',//Or 'no' 
    hidden : 'no', //Or  'yes'
    clearcache : 'yes',
    clearsessioncache : 'yes',
    zoom : 'yes',//Android only ,shows browser zoom controls 
    hardwareback : 'yes',
    mediaPlaybackRequiresUserAction : 'no',
    shouldPauseOnSuspend : 'no', //Android only 
    closebuttoncaption : 'Close', //iOS only
    disallowoverscroll : 'no', //iOS only 
    toolbar : 'yes', //iOS only 
    enableViewportScale : 'no', //iOS only 
    allowInlineMediaPlayback : 'no',//iOS only 
    presentationstyle : 'pagesheet',//iOS only 
    fullscreen : 'yes',//Windows only    
};

  constructor(
    private http: HttpClient,
    private navController: NavController,
    private modalController: ModalController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private carteiraService: CarteiraService,
    private platform: Platform,
    private file: File,
    private fileOpener: FileOpener,
    public fileTransfer: FileTransfer,
    private documentViewer: DocumentViewer,
    private theInAppBrowser: InAppBrowser
  ) {
    this.pagSeguro = {
      vlSaldoLiquido:  UtilsService.getEnToBr('' + this.pagSeguroService.vlSaldoLiquido)
    };
  }

  ngOnInit() {

    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      this.vlTotalStatusLength = 0;
      this.listVlTotalStatus = [];

      this.getListVlTotalStatus();
    }
  }

  public getListVlTotalStatus() {
    console.log('getListVlTotalStatus');

    this.carteiraService.urlService.exibirLoading('Buscando Total do Saldo Liquido...');

    const cdUsuarioLogado: number = this.passIdService.getPassId().cdUsuario;
    // https://luzicity.com.br/app-sponsored/wallet/pag-seguro/transaction/list/usuario/14
    const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/transaction/list/usuario/' + cdUsuarioLogado;

    console.log(url);

    this.carteiraService.http.get(url).subscribe(
        (listDados: any) => {
          this.carteiraService.urlService.fecharLoding();
          this.listVlTotalStatus = listDados.data.listStatus;
          this.vlTotalStatusLength = listDados.data.listStatus.length;

          this.pagSeguroService.vlSaldoLiquido = listDados.data.vlSaldoLiquido;
          this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido);

          if (this.listVlTotalStatus.length > 0) {
            // return this.carteiraService.urlService.presentAlert('Sucesso!', 'Valor total liquido: ' + this.pagSeguro.vlSaldoLiquido);
          } else {
            return this.carteiraService.urlService.presentAlert('Atenção!', 'Não existem ordens de pagamentos.');
          }
        });
  }

  onAddFundos() {
    this.navController.navigateRoot('carteira');
  }

  public openWithInAppBrowser(idPagseguroValor: number, despaymentlink : string){
    let target = "_blank";
    this.theInAppBrowser.create(despaymentlink,target,this.optionsPDF);
  }

  public openWithSystemBrowser(idPagseguroValor: number, despaymentlink : string){
    let target = "_system";
    this.theInAppBrowser.create(despaymentlink,target,this.optionsPDF);
  }

  public openWithCordovaBrowser(idPagseguroValor: number, despaymentlink : string){
    let target = "_self";
    this.theInAppBrowser.create(despaymentlink,target,this.optionsPDF);
  }

  onIsButtonPdf(message: string): boolean {
    return (message !== '') ? true : false;
  }

}
