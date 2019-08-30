import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../../provider/utils.service';

declare var PagSeguroDirectPayment: any;

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
})

export class PagamentoPage implements OnInit {

  public urlImagemProduto = this.carteiraService.urlService.getUrl();

  public expirationMonths = [
    { 1: 'Janeiro', 2: 'Fevereiro' }
  ];

  public expirationYears = [
    2019, 2020, 2021, 2022, 2023, 2024
  ];

  public loadings: any = {
    isBtnPagar: false
  };

  public pagSeguro: any = {
    vlTotal: 0,
    debito: {

    },
    boleto: {

    },
    creditCard: {
      num: '',
      cvv: '',
      monthExp: '',
      yearExp: '',
      brand: '',
      token: ''
    }
  }


  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService,
    private utilsService: UtilsService,
  ) {
    this.loadings.isBtnPagar = false;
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
    //botao confirmar
    //console.log(PagSeguroDirectPayment.getSenderHash());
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
    this.loadings.isBtnPagar = true;
    const valor: number = this.utilsService.getBrToEn(vlTotal);
    return await new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getPaymentMethods({
        amount: (valor),
        success: function (response) {
          resolve(response);
          console.log('valorEN: ' + valor);
        },
        error: function (response) {
          var errors = [];
          for (let code in response.errors) {
            errors.push(response.errors[code]);
          }
          reject(errors);
        },
        complete: function (response) {}
      });
    }).then((objSuccess) => {
      console.log('then: ' + this.pagSeguro.vlTotal);

      //console.log(objSuccess['paymentMethods']['ONLINE_DEBIT'].options);
      //console.log(objSuccess['paymentMethods']['CREDIT_CARD'].options);
      //console.log(objSuccess['paymentMethods']['BOLETO'].options);

      console.log(objSuccess);
      this.pagSeguro.paymentsMethods = objSuccess;
    }).catch((objError) => {
      console.log('output - error - showError');
      console.log(objError.toString());
    }).finally(() => {
      this.loadings.isBtnPagar = false;
    });
  }
}
