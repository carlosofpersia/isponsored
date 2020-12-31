import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NavController, ModalController, IonSlides } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../../provider/utils.service';
import { createInjectionToken } from '@angular/compiler/src/core';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { FormGroup, FormBuilder } from '@angular/forms';

// import { FormGroup, FormControl, Validators } from '@angular/forms';

declare var PagSeguroDirectPayment: any;

@Component({
  selector: 'app-pagamento',
  templateUrl: './pagamento.page.html',
  styleUrls: ['./pagamento.page.scss'],
})

export class PagamentoPage implements AfterViewInit {

  @ViewChild('slider') slider: IonSlides;

  public empresaForm: any;
  public registerForm: FormGroup;
  public registerBoletoForm: FormGroup;
  public registerCreditCardForm: FormGroup;
  public submitted = false;

  customActionSheetOptions: any = {
    /*
    header: 'Colors',
    subHeader: 'Select your favorite color'
    */
  };

  public loadings: any = {
    isBtnPagar: false,
    isBtnContinuar: false,
    paymentMethod: 0,
    dateMin: new Date(),
    dateMax: new Date(),
    disabledBtnCheckout: false,
  };

  public pagSeguro: any = {
    vlSaldoLiquido: UtilsService.getEnToBr('' + this.pagSeguroService.vlSaldoLiquido),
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
  };

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private readonly formBuilder: FormBuilder
  ) {

    this.registerForm = this.formBuilder.group(this.carteiraService.validateValorForm);
    this.registerBoletoForm = this.formBuilder.group(this.carteiraService.validateBoletoForm);
    this.registerCreditCardForm = this.formBuilder.group(this.carteiraService.validateCreditCardForm);

    // this.pagSeguro;
    this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
    const date: Date = new Date(Date.now());
    this.loadings.dateMin = (date.getFullYear() + '-' + ('00' + (date.getMonth() + 1)).slice(-2) + '-01');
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

  async ngAfterViewInit() {
    console.log('PagamentoPage.ngAfterViewInit');

    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      await this.initPagSeguro().then((initPagSeguro) => {
        this.loadScript(initPagSeguro);
      }).catch((error) => {
        this.carteiraService.urlService.presentAlert('Problema', error.toString());
        this.carteiraService.urlService.fecharLoding();
      });
    }
  }

  private loadScript(initPagSeguro: any) {
    return new Promise((resolve, reject) => {
      const scriptElement = document.createElement('script');

      // tslint:disable-next-line:no-string-literal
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
    console.log('PagamentoPage.onChangeValueAfter');
    if (this.pagSeguro.isActive) {
      this.cleanAndInit(false);
    }
  }

  onAddRemoverFundos(isAddFundos: any) {
    console.log('PagamentoPage.onAddRemoverFundos');
    console.log(this.pagSeguro.vlTotal);
    const vlTotal: number = (this.pagSeguro.vlTotal != undefined) ? this.pagSeguro.vlTotal : 0;
    this.pagSeguro.vlTotal = this.carteiraService.onAddRemoverFundos(isAddFundos, vlTotal);
  }

  onClearVlTotal() {
    console.log('PagamentoPage.onClearVlTotal');
    this.pagSeguro.isActive = false;
    this.loadings.isBtnContinuar = true;
    this.carteiraService.pagSeguroVlTotalAux = 0;
    this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
  }

  async onSegment() {
    console.log('PagamentoPage.onSegment');
    console.log(this.loadings.paymentMethod);
    this.pagSeguro.boleto.isActive = (this.loadings.paymentMethod == 0) ? true : false;
    this.pagSeguro.creditCard.isActive = (this.loadings.paymentMethod == 1) ? true : false;
    await this.slider.slideTo(this.loadings.paymentMethod);
  }

  async onSegmentChanged() {
    console.log('PagamentoPage.onSegmentChanged');
    console.log(this.loadings.paymentMethod);
    return this.loadings.paymentMethod = await this.slider.getActiveIndex();
  }

  onChangeInstallments(ev: any) {
    console.log('PagamentoPage.onChangeInstallments');
    console.log(ev.target.value);
    this.pagSeguro.creditCard.parcelas = ev.target.value;
  }

  /**
   * botao confirmar
   */
  async onDoCheckout() {
    console.log('PagamentoPage.onDoCheckout');
    console.log(this.pagSeguro);
    console.log(this.registerForm);
    console.log(this.registerBoletoForm);
    console.log(this.registerCreditCardForm);

    this.loadings.disabledBtnCheckout = true;

    if (this.pagSeguro.creditCard.isActive === true) {

      if (!this.pagSeguro.creditCard.configs.brand.isActive) {
        // this.cleanAndInit(false);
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
      if (pagSeguro === false) {
        console.log('await this.getCreateCardToken == false');
        return;
      }
      this.loadings.isBtnPagar = true;

      // const data = (JSON.parse(JSON.stringify(pagSeguro)));
      const data = pagSeguro;

      const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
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

      this.carteiraService.http.post(url, data).subscribe((objResult: any) => {

        if (objResult.success == true) {

          const vlSaldoLiquido: number = objResult.data.vlSaldoLiquido;
          this.pagSeguroService.vlSaldoLiquido = vlSaldoLiquido;
          this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(vlSaldoLiquido);
          this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
          this.loadings.isBtnPagar = false;
          return this.navController.navigateRoot('carteira-saldo');
        } else {
          this.carteiraService.urlService.presentAlert('Atenção!', objResult.message);
        }
      },
        (objResult: any) => {
          this.carteiraService.urlService.presentAlert('Error!', objResult.message);
        }, () => {

        });

    } else if (this.pagSeguro.boleto.isActive === true) {

      const documentoCpf: any = (this.pagSeguro.boleto.documentoCpf).replace(/[^0-9]/g, '');
      if (!UtilsService.isValidCPF(documentoCpf)) {
        this.pagSeguro.boleto.documentoCpf = '';
        return this.carteiraService.urlService.presentAlert('Atenção', 'CPF Inválido!');
      }

      const data: any = {};
      const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
      data.boleto = {};
      data.boleto.cdUsuarioLogado = cdUsuario;
      data.boleto.documentoCpf = documentoCpf;
      data.boleto.dtNascimento = this.pagSeguro.boleto.dtNascimento;
      data.boleto.telefone = this.pagSeguro.boleto.telefone;
      data.boleto.vlTotal = UtilsService.getBrToEn(this.pagSeguro.vlTotal);
      data.boleto.hash = PagSeguroDirectPayment.getSenderHash();

      console.log('print this.pagSeguro');
      console.log(this.pagSeguro);

      console.log('print data');
      console.log(data);

      const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/checkout/boleto';
      this.carteiraService.http.post(url, data).subscribe((objResult: any) => {

        if (objResult.success == true) {
          console.warn(objResult);
          const vlSaldoLiquido: number = objResult.data.vlSaldoLiquido;
          this.pagSeguroService.vlSaldoLiquido = vlSaldoLiquido;
          this.pagSeguro.vlSaldoLiquido = UtilsService.getEnToBr(vlSaldoLiquido);
          this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
          return this.navController.navigateRoot('carteira-saldo');
        } else {
          this.carteiraService.urlService.presentAlert('Atenção!', objResult.message);
        }
      },
        (objResult: any) => {
          this.carteiraService.urlService.presentAlert('Error!', objResult.message);
        }, () => {
          this.loadings.isBtnPagar = false;
        });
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
    console.log('PagamentoPage.initPagSeguro');

    this.carteiraService.urlService.exibirLoading('Aguarde...');
    const cdUsuario = this.passIdService.getPassId().cdUsuario;
    const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro';
    return await new Promise((resolve, reject) => {
      this.carteiraService.http.get(url, {}).subscribe(
        (res: any) => {
          resolve(res);
        }, (err) => {
          reject(err);
        });
    });
  }

  /*
   * 2. Apos chamada do rest para obter o sessionId, avisar ao front que esta com a sessao ativa.
   *    Aprovaitando para definir algumas variaveis necessarias para trafegar imagens entre outros objetos da configuracao
   */
  private loadSessionId(initPagSeguro: any) {
    console.log('PagamentoPage.loadSessionId');

    // tslint:disable-next-line:no-string-literal
    const sessionId = initPagSeguro['id'];
    PagSeguroDirectPayment.setSessionId(sessionId);
    // tslint:disable-next-line:no-string-literal
    const urlJs = initPagSeguro['urlJs'];
    // tslint:disable-next-line:no-string-literal
    const urlImg = initPagSeguro['urlImg'];
    // tslint:disable-next-line:no-string-literal
    const urlImgSmall = initPagSeguro['urlImgSmall'];
    // tslint:disable-next-line:no-string-literal
    const maxInstallment = initPagSeguro['maxInstallment'];
    // tslint:disable-next-line:no-string-literal
    const maxInstallmentNoInterest = initPagSeguro['maxInstallmentNoInterest'];

    this.carteiraService.pagSeguro = {
      sessionId,
      urlJs,
      urlImg,
      urlImgSmall,
      maxInstallment,
      maxInstallmentNoInterest
    };
    this.cleanAndInit(false);
  }

  /**
   * 3. Trazer quais as bandeiras sao aceitas de acordo com o valor total da compra.
   */
  async onPaymentMethods(vlTotal: any) {
    console.log('PagamentoPage.onPaymentMethods');

    this.pagSeguro.isActive = false;
    this.loadings.isBtnContinuar = true;
    const valor: number = UtilsService.getBrToEn((vlTotal != undefined) ? vlTotal : 0);
    console.log(valor);
    /*
     * @todo carloss, parei aqui!
     */
    if (valor < 10.0) {
      this.loadings.isBtnContinuar = false;
      return this.carteiraService.urlService.presentAlert('Atenção', 'Valor mínimo: R$ 10,00');
    }
    return await new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getPaymentMethods({
        amount: (valor),
        success: (response: any) => {
          resolve(response);
        },
        error: (response: any) => {
          const errors = [];
          /*
          for (let code in response.errors) {
            errors.push(response.errors[code]);
          }
          */
          reject(errors);
        },
        complete: (response: any) => { }
      });
    }).then((objSuccess: any) => {
      // console.log(objSuccess['paymentMethods']['ONLINE_DEBIT'].options);

      console.log('PagamentoPage.onPaymentMethods.then');

      console.log(objSuccess);
      // tslint:disable-next-line:no-string-literal
      const debitoOtions = objSuccess['paymentMethods']['DEPOSIT'].options;
      console.log(debitoOtions);
      // tslint:disable-next-line:no-string-literal
      const boletoOtions = objSuccess['paymentMethods']['BOLETO'].options;
      console.log(boletoOtions);
      // tslint:disable-next-line:no-string-literal
      this.pagSeguro.boleto.code = boletoOtions['BOLETO']['code'];
      // this.pagSeguro.boleto.image = this.carteiraService.pagSeguro.urlImg + boletoOtions['BOLETO']['images']['SMALL']['path'];
      // tslint:disable-next-line:no-string-literal
      const creditCardOtions = objSuccess['paymentMethods']['CREDIT_CARD'].options;
      console.error(objSuccess);
      console.error(creditCardOtions);

      this.pagSeguro.creditCard.configs.bandeirasAceitas = [];
      for (let i in creditCardOtions) {
        console.log('PagamentoPage.onPaymentMethods.for');
        // tslint:disable-next-line:no-string-literal
        if (creditCardOtions[i]['status'] === 'AVAILABLE') {
          // tslint:disable-next-line:no-string-literal
          const code = creditCardOtions[i]['code'];
          // tslint:disable-next-line:no-string-literal
          const name = creditCardOtions[i]['displayName'];
          // tslint:disable-next-line:no-string-literal
          const image = this.carteiraService.pagSeguro.urlImg + creditCardOtions[i]['images']['SMALL']['path'];
          this.pagSeguro.creditCard.configs.bandeirasAceitas.push({
            code,
            name,
            image
          });
        }
      }
      console.log('fim');
      this.pagSeguro.isActive = true;
      this.pagSeguro.creditCard.configs.installments = [];
    }).catch((objError: any) => {
      console.log('PagamentoPage.onPaymentMethods.catch');
      this.pagSeguro.isActive = false;
      this.carteiraService.urlService.presentAlert('Problema!', objError.toString());
      return this.navController.navigateRoot('home');
    }).finally(() => {
      console.log('PagamentoPage.onPaymentMethods.finally');
      this.loadings.isBtnContinuar = false;
    });
  }

  /**
   * 4. Encontrar a bandeira do cartao de credito de acordo com o numero do cartao.
   */
  onBandeiraCartaoCredito(ev: any) {
    console.log('PagamentoPage.onBandeiraCartaoCredito');

    let numCartao = ev.target.value;
    numCartao = numCartao.replace(/\s+/g, '');
    if (numCartao.length > 5) {
      return new Promise((resolve, reject) => {
        PagSeguroDirectPayment.getBrand({
          cardBin: (numCartao),
          success: (response: any) => {
            resolve(response);
          },
          error: (response: any) => {
            const errors = [];
            /*
            for (let code in response.errors) {
              errors.push(response.errors[code]);
            }
            */
            reject(errors);
          },
          complete: (response) => { }
        });
      }).then((objSuccess) => {
        // tslint:disable-next-line:no-string-literal
        this.pagSeguro.creditCard.configs.brand = objSuccess['brand'];
        this.pagSeguro.creditCard.configs.brand.isActive = true;
        this.pagSeguro.creditCard.configs.brand.image = this.carteiraService.pagSeguro.urlImgSmall
          + this.pagSeguro.creditCard.configs.brand.name + '.png';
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
    console.log('PagamentoPage.getSplitInstallments');

    return new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getInstallments({
        amount: UtilsService.getBrToEn(this.pagSeguro.vlTotal),
        brand: this.pagSeguro.creditCard.configs.brand.name,
        maxInstallmentNoInterest: this.carteiraService.pagSeguro.maxInstallmentNoInterest,
        maxInstallment: this.carteiraService.pagSeguro.maxInstallment,
        success: (response) => {
          resolve(response);
        },
        error: (response) => {
          const errors = [];
          /*
          for (let code in response.errors) {
            errors.push(response.errors[code]);
          }
          */
          reject(errors);
        },
        complete: (response) => { }
      });
    }).then((objSuccess) => {
      // tslint:disable-next-line:no-string-literal
      const installments = objSuccess['installments'][this.pagSeguro.creditCard.configs.brand.name];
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
    console.log('PagamentoPage.getCreateCardToken');

    return new Promise((resolve, reject) => {
      const dtMesAnoExp = new Date(this.pagSeguro.creditCard.dtMesAnoExp);

      console.log(this.pagSeguro.creditCard.cardNumber);

      PagSeguroDirectPayment.createCardToken({
        cardNumber: (this.pagSeguro.creditCard.cardNumber).replace(/[^0-9]/g, ''), // Número do cartão de crédito
        brand: this.pagSeguro.creditCard.configs.brand.name, // Bandeira do cartão
        cvv: this.pagSeguro.creditCard.cvv, // CVV do cartão
        expirationMonth: (dtMesAnoExp.getMonth() + 1), // Mês da expiração do cartão
        expirationYear: dtMesAnoExp.getFullYear(), // Ano da expiração do cartão, é necessário os 4 dígitos.
        success: (response) => {
          resolve(response);
        },
        error: (response) => {
          const errors = [];
          /*
          for (let code in response.errors) {
            errors.push(response.errors[code]);
          }
          */
          console.log('error::getCreateCardToken');
          reject(errors);
        },
        complete: (response) => {
          console.log('complete::getCreateCardToken');
        }
      });
    }).then((objSuccess) => {
      // tslint:disable-next-line:no-string-literal
      this.pagSeguro.creditCard.token = objSuccess['card'].token;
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
    console.log('PagamentoPage.cleanAndInit');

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
      vlSaldoLiquido: UtilsService.getEnToBr('' + this.pagSeguroService.vlSaldoLiquido),
      isActive: false,
      vlTotal,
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
    };
  }

  onListVlTotalStatus() {
    console.log('PagamentoPage.onListVlTotalStatus');
    this.navController.navigateRoot('carteira-saldo');
  }

}
