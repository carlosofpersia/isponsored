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
      isActive: false,
      code: '',
      cpf: '',
      dtNascimento: new Date(),
      telefone: ''
    },
    creditCard: {
      isActive: true,
      num: '',
      nome: '',
      mesAno: '',
      cvv: '',
      brand: '',
      token: '',
      bandeiras: []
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
    this.pagSeguro.boleto.dtNascimento = date.toISOString();
    this.loadings.dateMin = (date.getFullYear() + '-' + ("00" + (date.getMonth() + 1)).slice(-2) + '-01');
    this.loadings.dateMax = (date.getFullYear() + 14) + '-12' + '-31';
    this.loadings.paymentMethod = 0;
    this.loadings.isBtnPagar = false;
    this.loadings.isBtnContinuar = false;
    this.carteiraService.pagSeguro = {
      sessionId: '',
      hashCode: '',
      urlJs: '',
      url:'',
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
        this.carteiraService.pagSeguro.url = initPagSeguro['url'];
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
    header.append('Content-Type', 'application/json');
    header.append('Access-Control-Allow-Origin', '*');
    //header.append("Access-Control-Request-Headers", "*");
    header.append('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    //header.append('Access-Control-Allow-Headers', 'Origin, X-Requested-With, X-HTTP-Method-Override, Content-Type, Accept, Authorization, content-type');
    header.append("Access-Control-Allow-Credentials", "true");
    let reqOpts = {
      headers: header,
      params: new HttpParams(),
      withCredentials: true,
      /*mode: 'no-cors'*/
    };
    let requestOptions = new RequestOptions(reqOpts);
    this.carteiraService.urlService.exibirLoading("Aguarde...");
    let cdUsuario = this.passIdService.getPassId().idUsuario;
    const url: string = this.carteiraService.urlService.getUrl() + 'pagseguro';
    return new Promise((resolve, reject) => {
      this.carteiraService.http.get(url, requestOptions, requestOptions)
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

      const boletoOtions = objSuccess['paymentMethods']['BOLETO'].options;
      this.pagSeguro.boleto.code = boletoOtions['BOLETO']['code'];
      //this.pagSeguro.boleto.image = this.carteiraService.pagSeguro.url + boletoOtions['BOLETO']['images']['SMALL']['path'];
      
      console.log(objSuccess['paymentMethods']['CREDIT_CARD'].options);
      const creditCardOtions = objSuccess['paymentMethods']['CREDIT_CARD'].options;
      this.pagSeguro.creditCard.bandeiras = [];
      for(var i in creditCardOtions) {
        if( creditCardOtions[i]['status'] === 'AVAILABLE' ) {
          this.pagSeguro.creditCard.bandeiras.push( {
            code: creditCardOtions[i]['code'],
            name: creditCardOtions[i]['displayName'],
            //path: this.carteiraService.pagSeguro.url + creditCardOtions[i]['images']['SMALL']['path']
          } );
        }
      }

      console.log(this.pagSeguro);
      console.log(objSuccess);
      this.pagSeguro.paymentsMethods = objSuccess;
    }).catch((objError) => {
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => {
      this.loadings.isBtnContinuar = false;
    });
  }

  async segmentChanged(ev: any) {
    this.pagSeguro.creditCard.isActive = (this.loadings.paymentMethod == 0) ? true : false; 
    this.pagSeguro.boleto.isActive = (this.loadings.paymentMethod == 1) ? true : false; 
    await this.slider.slideTo(this.loadings.paymentMethod);
  }

  async slideChanged() {
    this.loadings.paymentMethod = await this.slider.getActiveIndex();
  }


  onChangeParcela(ev: any) {
    console.log(ev.target.value);
  }

  doCheckout(pagSeguro) {

    //botao confirmar
    console.log(PagSeguroDirectPayment.getSenderHash());

    this.loadings.isBtnPagar = true;
    console.log(this.pagSeguro);
  }

}
