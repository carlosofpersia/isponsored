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
    isActive: false,
    vlTotal: 0,
    debito: {},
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
      cpf: '',
      token: '',
      qtdParcelas: 0,
      configs: {
        bandeirasAceitas: [],
        installments: [],
        brand: {
          isActive: false,
          name: '',
          image: '',
          bin: '',
          cvvSize: 0,
          expirable: false,
          validationAlgorithm: ''
        }
      }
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
      maxInstallmentNoInterest: '',
      maxInstallment: '',
      urlJs: '',
      urlImg: '',
      urlImgSmall: ''
    };
  }

  ngOnInit() { }

  async ngAfterViewInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      const initPagSeguro = await this.initPagSeguro();

      await this.loadScript(initPagSeguro['urlJs']).then(() => {
        this.carteiraService.pagSeguro.maxInstallmentNoInterest = initPagSeguro['maxInstallmentNoInterest'];
        this.carteiraService.pagSeguro.maxInstallment = initPagSeguro['maxInstallment'];
        this.carteiraService.pagSeguro.urlImg = initPagSeguro['urlImg'];
        this.carteiraService.pagSeguro.urlImgSmall = initPagSeguro['urlImgSmall'];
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

  async onSegmentChanged(ev: any) {
    this.pagSeguro.creditCard.isActive = (this.loadings.paymentMethod == 0) ? true : false;
    this.pagSeguro.boleto.isActive = (this.loadings.paymentMethod == 1) ? true : false;
    await this.slider.slideTo(this.loadings.paymentMethod);
  }

  async onSlideChanged() {
    this.loadings.paymentMethod = await this.slider.getActiveIndex();
  }

  onChangeInstallments(ev: any) {
    console.log('onChangeInstallments');
    console.log(ev.target.value);
    this.pagSeguro.creditCard.qtdParcelas = ev.target.value;
  }

  onDoCheckout(pagSeguro) {
    //botao confirmar
    this.pagSeguro.creditCard.token = PagSeguroDirectPayment.getSenderHash();
    this.loadings.isBtnPagar = true;
    console.log(this.pagSeguro);
  } 

  /**
   * 1. iniciar a sessao com o pagSeguro.
   *    trazendo as constantes de configuracoes iniciais.
   */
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

  /**
   * 2. Trazer quais as bandeiras sao aceitas de acordo com o valor total da compra.
   */
  async onPaymentMethods(vlTotal) {
    this.pagSeguro.isActive = false;
    this.pagSeguro.creditCard.configs.installments = [];
    this.pagSeguro.creditCard.configs.brand.name = "Cartão";
    this.loadings.isBtnContinuar = true;
    const valor: number = UtilsService.getBrToEn(vlTotal);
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
      //console.log(objSuccess['paymentMethods']['ONLINE_DEBIT'].options);

      const boletoOtions = objSuccess['paymentMethods']['BOLETO'].options;
      this.pagSeguro.boleto.code = boletoOtions['BOLETO']['code'];
      //this.pagSeguro.boleto.image = this.carteiraService.pagSeguro.urlImg + boletoOtions['BOLETO']['images']['SMALL']['path'];
      const creditCardOtions = objSuccess['paymentMethods']['CREDIT_CARD'].options;
      this.pagSeguro.creditCard.configs.bandeirasAceitas = [];
      for (let i in creditCardOtions) {
        if (creditCardOtions[i]['status'] === 'AVAILABLE') {
          this.pagSeguro.creditCard.configs.bandeirasAceitas.push({
            code: creditCardOtions[i]['code'],
            name: creditCardOtions[i]['displayName'],
            image: this.carteiraService.pagSeguro.urlImg + creditCardOtions[i]['images']['SMALL']['path']
          });
        }
      }
      this.pagSeguro.isActive = true;
      this.pagSeguro.creditCard.configs.installments = [];
      if ((this.pagSeguro.creditCard.num).length > 5) {
        this.onBandeiraCartaoCredito({ target: { value: this.pagSeguro.creditCard.num } }, true);
      } else {
        //zera tudo.
      }

      console.log(this.carteiraService);

    }).catch((objError) => {
      this.pagSeguro.isActive = false;
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => {
      this.loadings.isBtnContinuar = false;
    });
  }

  /**
   * 3. Encontrar a bandeira do cartao de credito de acordo com o numero do cartao.
   */
  onBandeiraCartaoCredito(ev: any, isCheck) {

    console.log('onBandeiraCartaoCredito');
    console.log(ev.target.value);
    //Num: 4111 1111 1111 1111
    //Bandeira: VISA
    //Validade: 12/2030
    //CVV: 123
    let numCartao = ev.target.value;
    numCartao = numCartao.replace(/\s+/g, '');
    if (numCartao.length > 5
      || isCheck
    ) {
      return new Promise((resolve, reject) => {
        PagSeguroDirectPayment.getBrand({
          cardBin: (numCartao),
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
        this.pagSeguro.creditCard.configs.brand = objSuccess['brand'];
        this.pagSeguro.creditCard.configs.brand.isActive = true;
        this.pagSeguro.creditCard.configs.brand.image = this.carteiraService.pagSeguro.urlImgSmall + this.pagSeguro.creditCard.configs.brand.name + '.png';
        this.getSplitInstallments();
      }).catch((objError) => {

        this.pagSeguro.creditCard.configs.installments = [];
        this.pagSeguro.creditCard.configs.brand.isActive = false;
        this.pagSeguro.creditCard.configs.brand.name = 'Cartão';
        this.pagSeguro.creditCard.num = '';
        return this.carteiraService.urlService.presentAlert('Problema', 'Cartão Inválido!');
      }).finally(() => {
        this.loadings.isBtnContinuar = false;
      });
    } else if (numCartao.length <= 5) {
      this.pagSeguro.creditCard.configs.installments = [];
      this.pagSeguro.creditCard.configs.brand.isActive = false;
      this.pagSeguro.creditCard.configs.brand.name = 'Cartão';
    } else {

    }
  }

  /**
   * 4. Verificar a forma de parcelamento de acordo com o valor Total a ser pago e a bandeira do cartao de credito.
   */
  private getSplitInstallments() {
    console.log('getSplitInstallments');
    return new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getInstallments({
        amount: UtilsService.getBrToEn(this.pagSeguro.vlTotal),
        brand: this.pagSeguro.creditCard.configs.brand.name,
        maxInstallmentNoInterest: this.carteiraService.pagSeguro.maxInstallmentNoInterest,
        maxInstallment: this.carteiraService.pagSeguro.maxInstallment,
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
      })
    }).then((objSuccess) => {
      let installments = objSuccess['installments'][this.pagSeguro.creditCard.configs.brand.name];
      this.pagSeguro.creditCard.configs.installments = (installments?installments:[]).map((obj) => {
        obj.installmentAmount = UtilsService.getEnToBr(obj.installmentAmount);
        obj.totalAmount = UtilsService.getEnToBr(obj.totalAmount);
        return obj;
      });
    }).catch((objError) => {
      this.pagSeguro.creditCard.configs.installments = [];
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => { });

  }



}