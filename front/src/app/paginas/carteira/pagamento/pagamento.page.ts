import { Component, OnInit } from '@angular/core';
import { NavController, ModalController } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

declare var PagSeguroDirectPayment: any;

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
})

export class PagamentoPage implements OnInit {

  public urlImagemProduto = this.carteiraService.urlService.getUrl();

  creditCard = {
    num: '',
    cvv: '',
    monthExp: '',
    yearExp: '',
    brand: '',
    token: ''
  };

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService
  ) {
    this.carteiraService.pagSeguro = {
      sessionId: '',
      hashCode: '',
      urlJs: ''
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

  onPaymentMethods($event) {
    console.log($event);
    PagSeguroDirectPayment.getPaymentMethods({
      amount: parseFloat("5.66"),
      success: function (response) {

        console.log('success');
        console.log(response);

        //definir cada meio de pagamento aqui!

      },
      error: function (response) {
        console.log('error');
        console.log(response.errors);
        var errors = [];
        for (let code in response.errors) {
          errors.push(response.errors[code]);
        }
        console.log('showError');
        console.log(errors);
        console.log(errors.toString());
      },
      complete: function (response) {

        //console.log('complete');
        //console.log(response);
      }
    });
  }




}
