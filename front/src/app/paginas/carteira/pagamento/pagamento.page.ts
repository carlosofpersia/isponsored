import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, ModalController, IonSlides } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../../provider/utils.service';

//import { FormGroup, FormControl, Validators } from '@angular/forms';

declare var PagSeguroDirectPayment: any;

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
})

export class PagamentoPage implements OnInit {

  @ViewChild('slider') slider: IonSlides;

  public urlImagemProduto = this.carteiraService.urlService.getUrl();

  public loadings: any = {
    isBtnPagar: false,
    isBtnContinuar: false,
    paymentMethod: 0,
    dateMin: new Date(),
    dateMax: new Date()
  };

  public pagSeguro: any = {
    vlTotal: 0,
    debito: {

    },
    boleto: {

    },
    creditCard: {
      num: '',
      nome: '',
      mesAno: '',
      cvv: '',
      brand: '',
      token: ''
    },
    usuario: {
      cpf: ''
    }
  }

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService
  ) {

    const date: Date = new Date(Date.now());
    this.pagSeguro.creditCard.mesAno = date.toISOString();
    this.loadings.dateMin = (date.getFullYear() + '-' + ("00" + (date.getMonth() + 1)).slice(-2) + '-01');
    this.loadings.dateMax = (date.getFullYear() + 14) + '-12' + '-31';
    this.loadings.paymentMethod = 0;
    this.loadings.isBtnPagar = false;
    this.loadings.isBtnContinuar = false;
    this.carteiraService.pagSeguro = {
      sessionId: '',
      hashCode: '',
      urlJs: '',
      paymentsMethods: []
    };
  }

  ngOnInit() { }

  async ngAfterViewInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      const initPagSeguro = await this.initPagSeguro();
      await this.loadScript(initPagSeguro['urlJs']).then(() => {
        this.loadSessionId(initPagSeguro['id']);
        this.carteiraService.urlService.fecharLoding();
      });
    }
  }

  private loadScript(scriptUrl: string) {
    this.carteiraService.pagSeguro.urlJs = scriptUrl;
    return new Promise((resolve, reject) => {
      const scriptElement = document.createElement('script');
      scriptElement.src = scriptUrl;
      scriptElement.onload = resolve;
      document.body.appendChild(scriptElement);
    })
  }

  private loadSessionId(sessionId) {
    this.carteiraService.pagSeguro.sessionId = sessionId;
    PagSeguroDirectPayment.setSessionId(sessionId);
  }

  initPagSeguro() {
    let header: Headers = new Headers();
    let auth = 'carloss';
    header.set('Authorization', ('Token ' + auth));
    header.append('Access-Control-Allow-Origin', '*');
    let reqOpts = {
      headers: header,
      params: new HttpParams()
    };
    let requestOptions = new RequestOptions(reqOpts);
    this.carteiraService.urlService.exibirLoading("Aguarde...");
    let cdUsuario = this.passIdService.getPassId().idUsuario;
    const url: string = this.carteiraService.urlService.getUrl() + 'pagseguro';
    return new Promise((resolve, reject) => {
      this.carteiraService.http.get(url, requestOptions)
        .pipe(map(res => res.json()))
        .subscribe(
          res => {
            resolve(res);
          }, (err) => {
            reject(err);
          });
    });
  };

  async onPaymentMethods(vlTotal) {
    this.loadings.isBtnContinuar = true;
    const valor: number = UtilsService.getBrToEn(vlTotal);
    console.log(vlTotal);
    console.log(valor);
    console.log(valor < 10.00);
    if (valor < 10.0) {
      this.loadings.isBtnContinuar = false;
      return this.carteiraService.urlService.presentAlert('Atenção', 'Valor mínimo: R$ 10,00');
    }
    return await new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getPaymentMethods({
        amount: (valor),
        success: function (response) {
          resolve(response);
        },
        error: function (response) {
          var errors = [];
          for (let code in response.errors) {
            errors.push(response.errors[code]);
          }
          reject(errors);
        },
        complete: function (response) { }
      });
    }).then((objSuccess) => {
      console.log('then: ' + this.pagSeguro.vlTotal);

      //console.log(objSuccess['paymentMethods']['ONLINE_DEBIT'].options);
      //console.log(objSuccess['paymentMethods']['CREDIT_CARD'].options);
      //console.log(objSuccess['paymentMethods']['BOLETO'].options);

      console.log(objSuccess);
      this.pagSeguro.paymentsMethods = objSuccess;
    }).catch((objError) => {
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => {
      this.loadings.isBtnContinuar = false;
    });
  }

  async segmentChanged(ev: any) {
    await this.slider.slideTo(this.loadings.paymentMethod);
  }

  async slideChanged() {
    this.loadings.paymentMethod = await this.slider.getActiveIndex();
  }

  doCheckout(pagSeguro) {

    //botao confirmar
    console.log(PagSeguroDirectPayment.getSenderHash());

    this.loadings.isBtnPagar = true;
    console.log(this.pagSeguro);
  }

}
