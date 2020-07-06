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
    private documentViewer: DocumentViewer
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

    const cdUsuarioLogado: number = this.passIdService.getPassId().idUsuario;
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

  onOpenLocalPdf(idPagseguroValor: number, despaymentlink: any): void {

    this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 1');
    
      const opt: DocumentViewerOptions = {
        title: "Meu primeiro documento!"
      };

      var blob = new Blob(['http://localhost:8100/assets/pdf-pag-seguro/boleto1.pdf'], { type: 'application/pdf' });

      console.log(blob);


      let path = null;

      if( this.platform.is('ios') ) {
        path = this.file.documentsDirectory;
      } else {
        path = this.file.dataDirectory;
      }

      // path = this.file.applicationDirectory + 'assets/pdf-pag-seguro';

      // this.documentViewer.viewDocument('http://localhost:8100/assets/pdf-pag-seguro/boleto1.pdf', 'application/pdf', opt);

    let url = encodeURI('http://localhost:8100/assets/pdf-pag-seguro/boleto1.pdf');

console.log(this.file.externalApplicationStorageDirectory);

    const ft: FileTransferObject = this.fileTransfer.create()

    ft.download(url, path + Date.now() + '.pdf').then((result: any) => {

      console.log("Code = " + result.responseCode);
      console.log("Response = " + result.response);
      console.log("Sent = " + result.bytesSent);

      let url = result.toURL();
      this.documentViewer.viewDocument(url, 'application/pdf', opt);

    }).catch((err: any) => {

      console.log('err');
      console.log(err);

      console.log('download error source ' + err.source);
      console.log('download error target ' + err.target);
      console.log('upload error code is ' + err.code);
    });

    
    
    
    
    


/*
    if ( this.platform.is('android') ) {


      this.carteiraService.urlService.presentAlert('Atenção!', 'Problema AAAAA');

      this.carteiraService.urlService.presentAlert('Atenção Android!', 'onOpenLocalPdf[' + idPagseguroValor + ']::' + despaymentlink);

      const filePath = this.file.applicationDirectory + '/assets/pdf-pag-seguro';

console.log(filePath);

      let fakeName = Date.now();
      this.file.copyFile(filePath, 'boleto1.pdf', this.file.dataDirectory, `${fakeName}.pdf`).then(result => {
        this.fileOpener.open(result.nativeURL, 'application/pdf');
      });

      console.error('despaymentlink::' + despaymentlink);

      this.fileOpener.open(despaymentlink.toString(), 'application/pdf').then(() => {
          console.log('File is opened');
          console.error(despaymentlink);
          this.carteiraService.urlService.presentAlert('Atenção!', 'open Carloss1');
        }).catch(err =>  {
            this.carteiraService.urlService.presentAlert('Atenção!', 'Problema Carloss2');
            this.carteiraService.urlService.presentAlert('Atenção!', err);
            console.error('Error openening file: ' + err);
        });

      this.documentViewer.viewDocument(despaymentlink, 'application/pdf', {});


      this.carteiraService.urlService.presentAlert('Atenção!', 'Problema CCCCCC');

    } else {

      this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 2');

      const options: DocumentViewerOptions = {
        title: 'My PDF'
      };
      this.documentViewer.viewDocument('algumPdf...', 'application/pdf', options);

      this.carteiraService.urlService.presentAlert('Atenção!', 'Não é android');
    }
    */

  }

  onDownloadOpenPdf(idPagseguroValor: number, despaymentlink: string): void {


    despaymentlink = encodeURI('http://localhost:8100/assets/pdf-pag-seguro/boleto1.pdf');

    console.error(despaymentlink);

    const downloadUrl = despaymentlink;

    let path = this.file.dataDirectory;

    path = this.file.applicationDirectory + 'assets/pdf-pag-seguro/';
    console.log(path);

    const transfer = this.fileTransfer.create();

    this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 6');

    console.log(`${path + '_' + idPagseguroValor}.pdf`);

    const options: DocumentViewerOptions = {
      title: 'My PDF'
    }
    this.documentViewer.viewDocument(despaymentlink, 'application/pdf', options);




    transfer.download(downloadUrl, `${path + '_' + idPagseguroValor}.pdf` ).then(entry => {

      const url = entry.toUrl();

      this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 7' + url);

      if ( this.platform.is('ios') ) {

        this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 8----' + url);
        this.documentViewer.viewDocument('algumPdf...', 'application/pdf', {});
      } else {

        this.carteiraService.urlService.presentAlert('Atenção!', 'Problema 9' + url);
        this.carteiraService.urlService.presentAlert('Atenção!', 'onDownloadOpenPdf[' + idPagseguroValor + ']::' + despaymentlink);
        this.fileOpener.open(entry.nativeURL, 'application/pdf');
      }


    });


  }

  onIsButtonPdf(message: string): boolean {
    return (message !== '') ? true : false;
  }

}



