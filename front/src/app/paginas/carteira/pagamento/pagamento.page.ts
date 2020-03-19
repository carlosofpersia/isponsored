import { Component, OnInit, ViewChild } from '@angular/core';
import { NavController, ModalController, IonSlides } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../../provider/utils.service';
import { createInjectionToken } from '@angular/compiler/src/core';
import { PagSeguroService } from '../../../provider/pag-seguro.service';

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
    dateMax: new Date(),
    disabledBtnCheckout: false,
  };

  public pagSeguro: any = {
    vlSaldoLiquido: UtilsService.getEnToBr(''+this.pagSeguroService.vlSaldoLiquido),
    isActive: false,
    vlTotal: 0,
    debito: {},
    boleto: {
      isActive: false,
      code: '',
      documentoCpf: '',
      dtNascimento: new Date(),
      telefone: ''
    },
    creditCard: {
      isActive: true,
      cardNumber: '',
      nome: '',
      documentoCpf: '',
      dtMesAnoExp: '',
      cvv: '',
      token: '',
      hash: '',
      parcelas: {
        installmentAmount: 0,
        interestFree: false,
        quantity: 0,
        totalAmount: 0
      },
      configs: {
        bandeirasAceitas: [],
        installments: [],
        brand: {
          isActive: false,
          name: 'Cartão',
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
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService
  ) {
    this.pagSeguro;
    this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
    const date: Date = new Date(Date.now());
    this.loadings.dateMin = (date.getFullYear() + '-' + ("00" + (date.getMonth() + 1)).slice(-2) + '-01');
    this.loadings.dateMax = (date.getFullYear() + 14) + '-12' + '-31';
    this.loadings.paymentMethod = 0;
    this.loadings.isBtnPagar = false;
    this.loadings.isBtnContinuar = false;
    this.loadings.disabledBtnCheckout = false;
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
      await this.initPagSeguro().then((initPagSeguro) => {
        this.loadScript(initPagSeguro);
      }).catch((error) => {
        this.carteiraService.urlService.presentAlert('Problema', error.toString());
        this.carteiraService.urlService.fecharLoding();
      });;
    }
  }

  private loadScript(initPagSeguro) {
    return new Promise((resolve, reject) => {
      const scriptElement = document.createElement('script');
      scriptElement.src = initPagSeguro['urlJs'];
      scriptElement.onload = resolve;
      document.body.appendChild(scriptElement);
    }).then(() => {
      this.loadSessionId(initPagSeguro);
      this.carteiraService.urlService.fecharLoding();
    }).catch((error) => {
      this.carteiraService.urlService.presentAlert('Problema', error.toString());
      this.carteiraService.urlService.fecharLoding();
    });
  }

  onChangeValueAfter(ev: any) {
    if (this.pagSeguro.isActive) {
      this.cleanAndInit(false);
    }
  }

  onAddRemoverFundos(isAddFundos) {
    console.log('onAddRemoverFundos');
    this.pagSeguro.vlTotal = this.carteiraService.onAddRemoverFundos(isAddFundos, this.pagSeguro.vlTotal);
  }

  onClearVlTotal() {
    console.log('onClearVlTotal');
    this.pagSeguro.isActive = false;
    this.carteiraService.pagSeguroVlTotalAux = 0;
    this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
  }

  async onSegment() {
    this.pagSeguro.boleto.isActive = (this.loadings.paymentMethod == 0) ? true : false;
    this.pagSeguro.creditCard.isActive = (this.loadings.paymentMethod == 1) ? true : false;
    await this.slider.slideTo(this.loadings.paymentMethod);
  }

  async onSegmentChanged() {
    console.log('onSegmentChanged' + this.loadings.paymentMethod);
    return this.loadings.paymentMethod = await this.slider.getActiveIndex();
  }

  onChangeInstallments(ev: any) {
    console.log('onChangeInstallments');
    console.log(ev.target.value);
    this.pagSeguro.creditCard.parcelas = ev.target.value;
  }

  /**
   * botao confirmar
   */
  async onDoCheckout() {

    this.loadings.disabledBtnCheckout = true;

    if (this.pagSeguro.creditCard.isActive === true) {

      if (!this.pagSeguro.creditCard.configs.brand.isActive) {
        //this.cleanAndInit(false);
        return this.carteiraService.urlService.presentAlert('Atenção', 'Cartão Inválido!');
      }

      if ((this.pagSeguro.creditCard.nome).length < 5) {
        return this.carteiraService.urlService.presentAlert('Atenção', 'Nome impresso no cartão obrigatório');
      }

      const documentoCpf = (this.pagSeguro.creditCard.documentoCpf).replace(/[^0-9]/g, '');
      if (!UtilsService.isValidCPF(documentoCpf)) {
        this.pagSeguro.creditCard.documentoCpf = '';
        return this.carteiraService.urlService.presentAlert('Atenção', 'CPF Inválido!');
      }

      if (this.pagSeguro.creditCard.parcelas.quantity <= 0) {
        return this.carteiraService.urlService.presentAlert('Atenção', 'Quantidade de parcelas obritatória');
      }

      const pagSeguro = await this.getCreateCardToken();
      if (pagSeguro == false) {
        return;
      }
      this.loadings.isBtnPagar = true;

      let data = (JSON.parse(JSON.stringify(pagSeguro)));

      let cdUsuario: number = this.passIdService.getPassId().idUsuario;
      data.creditCard.cdUsuarioLogado = cdUsuario;
      data.creditCard.vlTotal = UtilsService.getBrToEn(data.vlTotal);
      data.creditCard.documentoCpf = documentoCpf;
      data.creditCard.cardNumber = (data.creditCard.cardNumber).replace(/[^0-9]/g, '');

      delete data.boleto;
      delete data.creditCard.configs;
      delete data.creditCard.isActive;
      delete data.debito;
      delete data.isActive;
      delete data.vlTotal;
      const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/checkout/credit-card';
      this.carteiraService.http.post(url, data).subscribe((result: any) => {
        const objResult = result.json();
        let vlSaldoLiquido:number = objResult.data.vlSaldoLiquido;
        this.pagSeguroService.vlSaldoLiquido = vlSaldoLiquido;
        this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido);
        this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
        return this.navController.navigateRoot('carteira-saldo');
      },
        (error) => {
          const objResult = error.json();
          this.carteiraService.urlService.presentAlert('Error!', objResult.message);
        }, () => {
          this.loadings.isBtnPagar = false;
        });

    } else if (this.pagSeguro.boleto.isActive === true) {

      let documentoCpf = (this.pagSeguro.boleto.documentoCpf).replace(/[^0-9]/g, '');
      if (!UtilsService.isValidCPF(documentoCpf)) {
        this.pagSeguro.boleto.documentoCpf = '';
        return this.carteiraService.urlService.presentAlert('Atenção', 'CPF Inválido!');
      }

      let data:any = {};
      let cdUsuario: number = this.passIdService.getPassId().idUsuario;
      data.boleto = {};
      data.boleto.cdUsuarioLogado = cdUsuario;
      data.boleto.documentoCpf = documentoCpf;
      data.boleto.dtNascimento = this.pagSeguro.boleto.dtNascimento;
      data.boleto.telefone = this.pagSeguro.boleto.telefone;
      data.boleto.vlTotal = UtilsService.getBrToEn(this.pagSeguro.vlTotal);

      console.log('print this.pagSeguro'); 
      console.log(this.pagSeguro);

      console.log('print data');
      console.log(data);




      /*



      @todo carloss, parei aqui!




            const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/checkout/credit-card';
      this.carteiraService.http.post(url, data).subscribe((result: any) => {
        const objResult = result.json();
        console.log(objResult.data.vlSaldoLiquido);
        let vlSaldoLiquido:Number = objResult.data.vlSaldoLiquido;
        this.pagSeguroService.vlSaldoLiquido = UtilsService.getEnToBr(vlSaldoLiquido);
        this.pagSeguro.vlSaldoLiquido = this.pagSeguroService.vlSaldoLiquido;
        this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
        return this.navController.navigateRoot('carteira-saldo');
      },
        (error) => {
          console.log('error!');
          console.log(error.json());
          const objResult = error.json();
          this.carteiraService.urlService.presentAlert('Error!', objResult.message);

        }, () => {
          this.loadings.isBtnPagar = false;
        });










{vlSaldoLiquido: "1178.13", isActive: true, vlTotal: "34,00", debito: {…}, boleto: {…}, …}

vlSaldoLiquido: "1178.13"

isActive: true

vlTotal: "34,00"
debito: {}
boleto:isActive: true
code: 202
documentoCpf: "977.142.671-00"
dtNascimento: "1983-12-07T23:28:21.880-03:00"
telefone: "(61) 99671-1594"
__proto__: Object
creditCard: {isActive: false, cardNumber: "", nome: "", documentoCpf: "", dtMesAnoExp: "2020-03-19T02:28:21.880Z", …}
__proto__: Object








    boleto: {
      isActive: false,
      code: '',
      documentoCpf: '',
      dtNascimento: new Date(),
      telefone: ''
    },
    creditCard: {





      
      */




      this.carteiraService.urlService.presentAlert('Sucesso - Boleto!', "Dados ficticios, sistema ainda esta sendo desenvolvido, se vc chegou ate aqui, aguente firme que estamos correndo, Dinheiro na conta, agora bora gastar patrocinando e comprando.");

    }

    setTimeout(() => {
      this.loadings.isBtnPagar = false;
    }, 10000);
  }

  /**
   * 1. iniciar a sessao com o pagSeguro.
   *    trazendo as constantes de configuracoes iniciais.
   */
  async initPagSeguro() {

    this.carteiraService.urlService.exibirLoading("Aguarde...");
    let cdUsuario = this.passIdService.getPassId().idUsuario;
    const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro';
    return await new Promise((resolve, reject) => {
      let header: Headers = new Headers();
      let auth = 'carloss';
      header.set('Authorization', ('Token ' + auth));
      header.append('Access-Control-Allow-Origin', '*');
      header.append('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
      header.append('Access-Control-Allow-Headers', 'Origin, X-Requested-With, X-HTTP-Method-Override, Content-Type, Accept, Authorization, content-type');
      header.append("Access-Control-Allow-Credentials", "true");
      header.append('Content-Type', 'application/text');
      let reqOpts = {
        headers: header,
        params: new HttpParams(),
        withCredentials: true,
        /*mode: 'no-cors'*/
      };
      let requestOptions = new RequestOptions(reqOpts);
      this.carteiraService.http.get(url, {})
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
    * 2. Apos chamada do rest para obter o sessionId, avisar ao front que esta com a sessao ativa.
    *    Aprovaitando para definir algumas variaveis necessarias para trafegar imagens entre outros objetos da configuracao
    */
  private loadSessionId(initPagSeguro) {
    const sessionId = initPagSeguro['id'];
    PagSeguroDirectPayment.setSessionId(sessionId);
    this.carteiraService.pagSeguro = {
      sessionId: sessionId,
      urlJs: initPagSeguro['urlJs'],
      urlImg: initPagSeguro['urlImg'],
      urlImgSmall: initPagSeguro['urlImgSmall'],
      maxInstallment: initPagSeguro['maxInstallment'],
      maxInstallmentNoInterest: initPagSeguro['maxInstallmentNoInterest'],
    }
    this.cleanAndInit(false);
  }

  /**
   * 3. Trazer quais as bandeiras sao aceitas de acordo com o valor total da compra.
   */
  async onPaymentMethods(vlTotal) {
    this.pagSeguro.isActive = false;
    this.loadings.isBtnContinuar = true;
    const valor: number = UtilsService.getBrToEn(vlTotal);
    /**
     * @todo carloss, parei aqui!
     */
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

      console.log(objSuccess);
      const debitoOtions = objSuccess['paymentMethods']['DEPOSIT'].options;
      console.log(debitoOtions);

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
    }).catch((objError) => {
      this.pagSeguro.isActive = false;
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => {
      this.loadings.isBtnContinuar = false;
    });
  }

  /**
   * 4. Encontrar a bandeira do cartao de credito de acordo com o numero do cartao.
   */
  onBandeiraCartaoCredito(ev: any) {
    let numCartao = ev.target.value;
    numCartao = numCartao.replace(/\s+/g, '');
    if (numCartao.length > 5) {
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
        this.cleanAndInit(true);
        this.pagSeguro.creditCard.cardNumber = '';
        return this.carteiraService.urlService.presentAlert('Problema', 'Cartão Inválido!');
      }).finally(() => {
        this.loadings.isBtnContinuar = false;
      });
    } else if (numCartao.length <= 5) {
      this.cleanAndInit(true);
    } else {

    }
  }

  /**
   * 5. Verificar a forma de parcelamento de acordo com o valor Total a ser pago e a bandeira do cartao de credito.
   */
  getSplitInstallments() {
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
      this.pagSeguro.creditCard.configs.installments = (installments ? installments : []).map((obj) => {
        obj.installmentAmount = UtilsService.getEnToBr(obj.installmentAmount);
        obj.totalAmount = UtilsService.getEnToBr(obj.totalAmount);
        return obj;
      });
    }).catch((objError) => {
      this.pagSeguro.creditCard.configs.installments = [];
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => { });

  }


  /**
   * 6. Verificar a forma de parcelamento de acordo com o valor Total a ser pago e a bandeira do cartao de credito.
   */
  getCreateCardToken() {
    return new Promise((resolve, reject) => {
      const dtMesAnoExp = new Date(this.pagSeguro.creditCard.dtMesAnoExp);

      console.log(this.pagSeguro.creditCard.cardNumber);

      PagSeguroDirectPayment.createCardToken({
        cardNumber: (this.pagSeguro.creditCard.cardNumber).replace(/[^0-9]/g, ''), // Número do cartão de crédito
        brand: this.pagSeguro.creditCard.configs.brand.name, // Bandeira do cartão
        cvv: this.pagSeguro.creditCard.cvv, // CVV do cartão
        expirationMonth: (dtMesAnoExp.getMonth() + 1), // Mês da expiração do cartão
        expirationYear: dtMesAnoExp.getFullYear(), // Ano da expiração do cartão, é necessário os 4 dígitos.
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
      this.pagSeguro.creditCard.token = objSuccess["card"].token;
      this.pagSeguro.creditCard.hash = PagSeguroDirectPayment.getSenderHash();
      return this.pagSeguro;
    }).catch((objError) => {
      this.carteiraService.urlService.presentAlert('Problema', objError.toString());
      return false;
    }).finally(() => {
      this.loadings.disabledBtnCheckout = false;
    });
  }

  public cleanAndInit(isResume: boolean) {
    if (isResume) {
      this.pagSeguro.creditCard.configs.installments = [];
      this.pagSeguro.creditCard.configs.brand.isActive = false;
      this.pagSeguro.creditCard.configs.brand.name = 'Cartão';
      return;
    }
    this.loadings.paymentMethod = 0;
    const vlTotal = this.pagSeguro.vlTotal;
    const date: Date = new Date(Date.now());
    this.pagSeguro = {
      vlSaldoLiquido: UtilsService.getEnToBr(''+this.pagSeguroService.vlSaldoLiquido),
      isActive: false,
      vlTotal: vlTotal,
      debito: {},
      boleto: {
        isActive: true,
        code: '',
        documentoCpf: '',
        dtNascimento: date.toISOString(),
        telefone: ''
      },
      creditCard: {
        isActive: false,
        cardNumber: '',
        nome: '',
        documentoCpf: '',
        dtMesAnoExp: date.toISOString(),
        cvv: '',
        token: '',
        hash: '',
        parcelas: {
          installmentAmount: 0,
          interestFree: false,
          quantity: 0,
          totalAmount: 0
        },
        configs: {
          bandeirasAceitas: [],
          installments: [],
          brand: {
            isActive: false,
            name: 'Cartão',
            image: '',
            bin: '',
            cvvSize: 0,
            expirable: false,
            validationAlgorithm: ''
          }
        }
      }
    }
  }


  onListVlTotalStatus() {
    this.navController.navigateRoot('carteira-saldo');
  }

}