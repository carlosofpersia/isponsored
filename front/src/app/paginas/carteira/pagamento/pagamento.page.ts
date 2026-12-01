import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NavController, ModalController, IonSlides, MenuController } from '@ionic/angular';
import { CarteiraService } from '../carteira.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from '../../../provider/utils.service';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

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
    servico: {
      isBarcode: false,
      isLoja: false,
      isCarteira: true,
    },
    vlSaldoLiquidoBr: UtilsService.getEnToBr('' + this.pagSeguroService.vlSaldoLiquido),
    nuCnpjCpfNotaFiscal: '',
    isActive: false,
    isBtnSaldo: false,
    vlTotal: 0,
    vlTotalAux: 0,
    vlTotalSaldoFundos: 0,
    data: {}
  };

  constructor(
    private navController: NavController,
    private carteiraService: CarteiraService,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private readonly formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    public menuCtrl: MenuController
  ) {
    console.log('construct');
    this.menuCtrl.enable(true);
    this.loadings.isBtnPagar = true;

    this.registerForm = this.formBuilder.group(this.carteiraService.validateValorForm);

    this.pagSeguro.data = this.pagSeguroService.pagSeguro;
    this.registerCreditCardForm = this.formBuilder.group(this.carteiraService.validateCreditCardForm);

    this.pagSeguro.servico.isCarteira = this.pagSeguroService.pagSeguro.servico.isCarteira;
    console.log('this.router.url: ' + this.router.url);
    console.log(this.router.url === '/carteira/compras');
    if (this.router.url === '/carteira/compras') {
      console.log('Veio do barcode!');
      this.pagSeguro.servico.isCarteira = false;
      this.pagSeguro.isActive = true;
      this.pagSeguro.vlTotal = UtilsService.getEnToBr(this.pagSeguroService.pagSeguro.vlTotal);
      this.pagSeguro.vlTotalAux = this.pagSeguroService.pagSeguro.vlTotal;
      this.pagSeguro.isBtnSaldo = true;
      this.pagSeguro.data.creditCard.isActive = true;
    } else {
      this.pagSeguro.servico.isCarteira = true;
      this.pagSeguro.isActive = false;
      this.cleanAndInit(false);

      this.registerBoletoForm = this.formBuilder.group(this.carteiraService.validateBoletoForm);
      this.pagSeguro.data.boleto.isActive = true;

      // this.loadings.isBtnPagar = false;
      this.loadings.isBtnContinuar = false;
      this.loadings.disabledBtnCheckout = false;
      this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
      this.loadings.paymentMethod = 0;
      this.pagSeguro.isBtnSaldo = false;
    }
    this.pagSeguro.nuCnpjCpfNotaFiscal = '';

    const date: Date = new Date(Date.now());
    this.loadings.dateMin = (date.getFullYear() + '-' + ('00' + (date.getMonth() + 1)).slice(-2) + '-01');
    this.loadings.dateMax = (date.getFullYear() + 14) + '-12' + '-31';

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
      return this.navController.navigateRoot('login');
    } else {
      await this.initPagSeguro().then((initPagSeguro) => {
        this.loadScript(initPagSeguro);
      }).catch((error: any) => {
        this.carteiraService.urlService.presentAlert('Problema', error.toString());
        this.carteiraService.urlService.fecharLoding();
      });
    }
  }

  async loadScript(initPagSeguro: any) {
    console.log('PagamentoPage.loadScript');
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

  async onChangeKey(event: any) {
    let regexp = new RegExp('[0-9,./]');
    if (!regexp.test(event.key)) { }
  }

  onChangeValueAfter(vlTotal: any) {
    console.log('PagamentoPage.onChangeValueAfter: ' + this.pagSeguro.isActive + ' vlTotal:' + vlTotal);

    if (this.pagSeguro.isActive && this.pagSeguro.servico.isCarteira) {
      console.log('Before: ');
      console.log(vlTotal);
      if (vlTotal === undefined || vlTotal === '') {
        let vlTotalAux = this.pagSeguro.vlTotalAux;
        this.pagSeguro.vlTotal = vlTotalAux > 10 ? UtilsService.getEnToBr(vlTotalAux) : '0,00';
        return;
      }
      vlTotal = UtilsService.getBrToEn(vlTotal);
      console.log('After: ');
      console.log(vlTotal);
      if (Number.isNaN(vlTotal) || vlTotal <= 10) {
        let vlTotalAux = this.pagSeguro.vlTotalAux;
        this.pagSeguro.vlTotal = vlTotalAux > 10 ? UtilsService.getEnToBr(vlTotalAux) : '0,00';
        console.log(this.pagSeguro.vlTotal);
        return;
      }
      this.pagSeguro.vlTotalAux = vlTotal;
      this.pagSeguro.isActive = false;
      this.cleanAndInit(false);
      this.loadings.paymentMethod = 0;
      this.pagSeguro.data.boleto.isActive = true;
    }
  }

  onAddRemoverFundos(isAddFundos: any) {
    console.log('PagamentoPage.onAddRemoverFundos');
    console.log(this.pagSeguro.vlTotal);
    const vlTotal: number = (this.pagSeguro.vlTotal != undefined) ? this.pagSeguro.vlTotal : 0;
    this.pagSeguro.vlTotal = this.carteiraService.onAddRemoverFundos(isAddFundos, vlTotal);
    this.pagSeguro.vlTotalAux = UtilsService.getBrToEn(this.pagSeguro.vlTotal);
  }

  onClearVlTotal() {
    console.log('PagamentoPage.onClearVlTotal');
    this.pagSeguro.isActive = false;
    this.loadings.isBtnContinuar = false;
    this.carteiraService.pagSeguroVlTotalAux = 0;
    this.pagSeguro.nuCnpjCpfNotaFiscal = '';
    this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
  }

  async onSegment() {
    console.log('PagamentoPage.onSegment');
    console.log(this.loadings.paymentMethod);
    this.pagSeguro.data.boleto.isActive = (this.loadings.paymentMethod == 0) ? true : false;
    this.pagSeguro.data.creditCard.isActive = (this.loadings.paymentMethod == 1) ? true : false;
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
    this.pagSeguro.data.creditCard.parcelas = ev.target.value;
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
    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;

    if (this.pagSeguro.data.creditCard.isActive === true) {

      console.log('creditCard.isActive');
      if (!this.isFormCardCreditNoDisabled()) {

        if (!this.pagSeguro.data.creditCard.configs.brand.isActive) {
          return this.carteiraService.urlService.presentAlert('Atenção', 'Cartão Inválido!');
        }
        if ((this.pagSeguro.data.creditCard.nome).length < 5) {
          return this.carteiraService.urlService.presentAlert('Atenção', 'Nome impresso no cartão obrigatório');
        }
        let documentoCpf = (this.pagSeguro.data.creditCard.documentoCpf).replace(/[^0-9]/g, '');
        if (!UtilsService.isValidCPF(documentoCpf)) {
          this.pagSeguro.data.creditCard.documentoCpf = '';
          return this.carteiraService.urlService.presentAlert('Atenção', 'CPF Inválido!');
        }
        if (this.pagSeguro.data.creditCard.dtMesAnoExp == '') {
          return this.carteiraService.urlService.presentAlert('Atenção', 'Val. Mês/Ano - obritatório');
        }
        if (this.pagSeguro.data.creditCard.cvv == '') {
          return this.carteiraService.urlService.presentAlert('Atenção', 'CVV obritatório');
        }
        if (this.pagSeguro.data.creditCard.parcelas.quantity <= 0) {
          return this.carteiraService.urlService.presentAlert('Atenção', 'Quantidade de parcelas obritatória');
        }
        if (!this.registerCreditCardForm.valid) {
          return this.carteiraService.urlService.presentAlert('Atenção', 'Revise os campos!');
        }

        const pagSeguroAux = await this.getCreateCardToken();
        if (pagSeguroAux === false) {
          console.log('await this.getCreateCardToken == false');
          return;
        }

        // this.loadings.isBtnPagar = true;

        let data: any = {};
        data.creditCard = (JSON.parse(JSON.stringify(pagSeguroAux.data.creditCard)));
        data.creditCard.vlTotal = UtilsService.getBrToEn(pagSeguroAux.vlTotal);
        data.creditCard.documentoCpf = documentoCpf;
        data.creditCard.cardNumber = (data.creditCard.cardNumber).replace(/[^0-9]/g, '');
        data.creditCard.cdUsuarioLogado = cdUsuario;
        console.log(data);

        const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro/checkout/credit-card';
        console.log(url);
        this.carteiraService.http.post(url, data).subscribe((objResult: any) => {
          console.log(objResult);
          if (objResult.success == true) {
            const vlSaldoLiquido: number = objResult.data.vlSaldoLiquido;
            this.pagSeguroService.vlSaldoLiquido = vlSaldoLiquido;
            this.pagSeguro.vlSaldoLiquidoBr = UtilsService.getEnToBr(vlSaldoLiquido);
            this.pagSeguroService.pagSeguro = this.pagSeguro.data;
            this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
            // this.loadings.isBtnPagar = false;

            let dataPedido: any = {};
            dataPedido.cdUsuario = cdUsuario;
            dataPedido.vlTotalProduto = pagSeguroAux.vlTotalAux;
            dataPedido.vlTotalFrete = pagSeguroAux.vlTotalFrete;
            this.gerarPedido(dataPedido);

          } else {
            this.carteiraService.urlService.presentAlert('Atenção!', objResult.message);
          }
        }, (objResult: any) => {
          this.carteiraService.urlService.presentAlert('Error!', objResult.message);
        }, () => { });

      } else {

        let dataPedido: any = {};
        dataPedido.cdUsuario = cdUsuario;
        dataPedido.vlTotalProduto = this.pagSeguro.vlTotalAux;
        dataPedido.vlTotalFrete = this.pagSeguro.vlTotalFrete;
        this.gerarPedido(dataPedido);
      }

    } else if (this.pagSeguro.data.boleto.isActive === true) {
      console.log('boleto.isActive');




      const documentoCpf: any = (this.pagSeguro.data.boleto.documentoCpf).replace(/[^0-9]/g, '');
      if (!UtilsService.isValidCPF(documentoCpf)) {
        this.pagSeguro.data.boleto.documentoCpf = '';
        return this.carteiraService.urlService.presentAlert('Atenção', 'CPF Inválido!');
      }

      const data: any = {};
      const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
      data.boleto = {};
      data.boleto.cdUsuarioLogado = cdUsuario;
      data.boleto.documentoCpf = documentoCpf;
      data.boleto.dtNascimento = this.pagSeguro.data.boleto.dtNascimento;
      data.boleto.telefone = this.pagSeguro.data.boleto.telefone;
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
          this.pagSeguro.vlSaldoLiquidoBr = UtilsService.getEnToBr(vlSaldoLiquido);

          this.pagSeguroService.pagSeguro = this.pagSeguro.data;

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
      // this.loadings.isBtnPagar = false;
    }, 10000);
  }


  private gerarPedido(data: any): void {
    console.log('PagamentoPage.gerarPedido');

    if (!this.pagSeguro.servico.isCarteira) {

      data.cdEmpresa = this.pagSeguroService.pagSeguro.cdEmpresa;
      data.nuCnpjCpfNotaFiscal = this.pagSeguro.nuCnpjCpfNotaFiscal;

      const urlService = this.carteiraService.urlService;
      const navController = this.navController;
      console.log(data);

      urlService.exibirLoading('Carregando...');

      if (this.pagSeguroService.pagSeguro.servico.isLoja) {

        console.log('isLoja');

        data.formComprar = this.pagSeguroService.pagSeguro.listProdutos;
        const url: string = urlService.getUrl() + 'vitrine/gerar-pedido/user/' + data.cdUsuario;
        console.log(url);

        this.carteiraService.http.post(url, data).subscribe((objResult: any) => {
          console.log(objResult);
          this.pagSeguroService.pagSeguro = {};
          if (objResult.success) {
            this.pagSeguroService.vlSaldoLiquido = objResult.data.vlSaldoLiquido;
            this.pagSeguro.vlSaldoLiquidoBr = UtilsService.getEnToBr(objResult.data.vlSaldoLiquido);
            urlService.presentAlert(objResult.data.status, objResult.message);
            navController.navigateRoot('/campanhas-tabs/meus-pedidos');
          } else {
            urlService.presentAlert('Atention!', objResult.message);
          }
          urlService.fecharLoding();
        }, (objError: any) => {
          urlService.fecharLoding();
          urlService.presentAlert('Error!', objError.message);
          this.navController.navigateBack('vitrine-loja/empresa/' + data.cdEmpresa);
          console.error(objError);
        }, () => {
          console.log('final pagamento.gerarPedido');
          this.pagSeguroService.pagSeguro.servico = {
            isCarteira: true
          }
        });

      } else if (this.pagSeguroService.pagSeguro.servico.isBarcode) {

        console.log('isBarcode');

        data.formComprar = this.pagSeguroService.pagSeguro.listProdutosBarcode;
        const url: string = this.carteiraService.urlService.getUrl() + 'barcode/gerar-pedido/cd-usuario/' + data.cdUsuario;
        this.carteiraService.http.post(url, data).subscribe((objResult: any) => {
          console.log(objResult);
          this.pagSeguroService.pagSeguro = {};
          if (objResult.success == true) {
            this.pagSeguroService.vlSaldoLiquido = objResult.data.vlSaldoLiquido;
            this.pagSeguro.vlSaldoLiquidoBr = UtilsService.getEnToBr(objResult.data.vlSaldoLiquido);
            this.carteiraService.urlService.presentAlert(objResult.data.status, objResult.message);
            this.navController.navigateRoot('campanhas-tabs/meus-pedidos');
          } else {
            this.carteiraService.urlService.presentAlert('Atenção!', objResult.message);
          }
          urlService.fecharLoding();
        }, (objError: any) => {
          urlService.fecharLoding();
          this.carteiraService.urlService.presentAlert('Error!', objError.message);
          this.navController.navigateBack('loja/barcode');
          console.error(objError);
        }, () => {
          console.log('final pagamento.gerarPedido');
          this.pagSeguroService.pagSeguro.servico = {
            isCarteira: true
          }
        });
      } else { }

    } else {
      this.navController.navigateRoot('carteira-saldo');
    }
  }

  /**
   * 1. iniciar a sessao com o pagSeguro.
   *    trazendo as constantes de configuracoes iniciais.
   */
  async initPagSeguro() {
    console.log('PagamentoPage.initPagSeguro');

    this.carteiraService.urlService.exibirLoading('Aguarde...');
    const url: string = this.carteiraService.urlService.getUrl() + 'wallet/pag-seguro';
    return await new Promise((resolve, reject) => {
      this.carteiraService.http.get(url, {}).subscribe(
        (res: any) => {
          const payload = res && res.data && res.data.urlJs ? res.data : res;
          if (!payload || typeof payload !== 'object' || !payload.urlJs) {
            reject(new Error(this.pagSeguroSessionMessage(res)));
            return;
          }
          resolve(payload);
        }, (err) => {
          reject(err);
        });
    });
  }

  private pagSeguroSessionMessage(res: any): string {
    const raw = typeof res === 'string' ? res : (res && res.message) || '';
    if (/401|Unauthorized|não autorizado|nao autorizado/i.test(raw)) {
      return 'PagSeguro recusou a sessão (não autorizado). Atualize o token sandbox no servidor.';
    }
    const clean = String(raw).replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' ').trim();
    return clean || 'PagSeguro não devolveu a URL do checkout.';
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

    console.log('isCarteira' + this.pagSeguro.servico.isCarteira);
    if (!this.pagSeguro.servico.isCarteira) {
      this.onPaymentMethods(this.pagSeguro.vlTotal);
    }
  }

  /**
   * 3. Trazer quais as bandeiras sao aceitas de acordo com o valor total da compra.
   */
  async onPaymentMethods(vlTotal: any) {
    console.log('PagamentoPage.onPaymentMethods' + this.pagSeguro.servico.isCarteira + ' vlTotal: ' + vlTotal);

    if (this.pagSeguro.servico.isCarteira) {

      this.pagSeguro.isActive = false;
      this.loadings.isBtnContinuar = true;

      if (vlTotal === undefined || vlTotal === '') {
        this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
        this.carteiraService.urlService.presentAlert('Atenção', 'Valor mínimo: R$ 10,00');
        return;
      }

      vlTotal = UtilsService.getBrToEn((vlTotal));
      if (Number.isNaN(vlTotal) || vlTotal < 10) {
        this.pagSeguro.vlTotal = UtilsService.getEnToBr(0);
        this.loadings.isBtnContinuar = false;
        this.carteiraService.urlService.presentAlert('Atenção', 'Valor mínimo: R$ 10,00');
        return;
      }
    } else {
      vlTotal = UtilsService.getBrToEn((vlTotal));
    }

    return await new Promise((resolve, reject) => {
      PagSeguroDirectPayment.getPaymentMethods({
        amount: (vlTotal),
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
      this.pagSeguro.data.boleto.code = boletoOtions['BOLETO']['code'];
      // this.pagSeguro.data.boleto.image = this.carteiraService.pagSeguro.urlImg + boletoOtions['BOLETO']['images']['SMALL']['path'];
      // tslint:disable-next-line:no-string-literal
      const creditCardOtions: any = objSuccess['paymentMethods']['CREDIT_CARD'].options;
      console.error(objSuccess);
      console.error(creditCardOtions);

      this.pagSeguro.data.creditCard.configs.bandeirasAceitas = [];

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
          this.pagSeguro.data.creditCard.configs.bandeirasAceitas.push({
            code,
            name,
            image
          });
        }
      }
      console.log('fim');
      this.pagSeguro.isActive = true;
      this.pagSeguro.data.creditCard.configs.installments = [];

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
          complete: (response: any) => { }
        });
      }).then((objSuccess: any) => {
        // tslint:disable-next-line:no-string-literal
        this.pagSeguro.data.creditCard.configs.brand = objSuccess['brand'];
        this.pagSeguro.data.creditCard.configs.brand.isActive = true;
        this.pagSeguro.data.creditCard.configs.brand.image = this.carteiraService.pagSeguro.urlImgSmall
          + this.pagSeguro.data.creditCard.configs.brand.name + '.png';
        this.getSplitInstallments();
      }).catch((objError: any) => {
        this.cleanAndInit(true);
        this.pagSeguro.data.creditCard.cardNumber = '';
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
        brand: this.pagSeguro.data.creditCard.configs.brand.name,
        maxInstallmentNoInterest: this.carteiraService.pagSeguro.maxInstallmentNoInterest,
        maxInstallment: this.carteiraService.pagSeguro.maxInstallment,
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
      // tslint:disable-next-line:no-string-literal
      const installments = objSuccess['installments'][this.pagSeguro.data.creditCard.configs.brand.name];
      this.pagSeguro.data.creditCard.configs.installments = (installments ? installments : []).map((obj: any) => {
        obj.installmentAmount = UtilsService.getEnToBr(obj.installmentAmount);
        obj.totalAmount = UtilsService.getEnToBr(obj.totalAmount);
        return obj;
      });
    }).catch((objError: any) => {
      this.pagSeguro.data.creditCard.configs.installments = [];
      return this.carteiraService.urlService.presentAlert('Problema', objError.toString());
    }).finally(() => { });

  }


  /**
   * 6. Verificar a forma de parcelamento de acordo com o valor Total a ser pago e a bandeira do cartao de credito.
   */
  getCreateCardToken() {
    console.log('PagamentoPage.getCreateCardToken');

    return new Promise((resolve, reject) => {
      const dtMesAnoExp = new Date(this.pagSeguro.data.creditCard.dtMesAnoExp);

      console.log(this.pagSeguro.data.creditCard.cardNumber);

      PagSeguroDirectPayment.createCardToken({
        cardNumber: (this.pagSeguro.data.creditCard.cardNumber).replace(/[^0-9]/g, ''), // Número do cartão de crédito
        brand: this.pagSeguro.data.creditCard.configs.brand.name, // Bandeira do cartão
        cvv: this.pagSeguro.data.creditCard.cvv, // CVV do cartão
        expirationMonth: (dtMesAnoExp.getMonth() + 1), // Mês da expiração do cartão
        expirationYear: dtMesAnoExp.getFullYear(), // Ano da expiração do cartão, é necessário os 4 dígitos.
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
          console.log('error::getCreateCardToken');
          reject(errors);
        },
        complete: (response: any) => {
          console.log('complete::getCreateCardToken');
        }
      });
    }).then((objSuccess: any) => {
      // tslint:disable-next-line:no-string-literal
      this.pagSeguro.data.creditCard.token = objSuccess['card'].token;
      this.pagSeguro.data.creditCard.hash = PagSeguroDirectPayment.getSenderHash();
      return this.pagSeguro;
    }).catch((objError: any) => {
      this.carteiraService.urlService.presentAlert('Problema', objError.toString());
      return false;
    }).finally(() => {
      this.loadings.disabledBtnCheckout = false;
    });
  }

  public cleanAndInit(isResume: boolean) {
    console.log('PagamentoPage.cleanAndInit');
    this.pagSeguroService.cleanAndInit(isResume);
    if (!isResume) {
      this.pagSeguro.data = this.pagSeguroService.pagSeguro;
    }
  }

  onListVlTotalStatus() {
    console.log('PagamentoPage.onListVlTotalStatus');
    // this.navController.navigateRoot('carteira-saldo');
  }

  async onUsarSaldo($event: any) {
    console.log('onUsarSaldo.INICIO');
    console.log($event.detail.checked);
    console.log(this.pagSeguroService.vlSaldoLiquido);
    console.log(this.pagSeguroService.pagSeguro);
    console.log(this.pagSeguro);

    console.log('Antes -- ');

    if ($event.detail.checked) {

      let vlSaldo: number = this.pagSeguro.vlTotalAux;
      if (this.pagSeguroService.vlSaldoLiquido >= this.pagSeguro.vlTotalAux) {

        this.pagSeguro.vlTotalSaldoFundos = this.pagSeguro.vlTotalAux;
        vlSaldo = 0;
      } else if (this.pagSeguroService.vlSaldoLiquido < this.pagSeguro.vlTotalAux) {

        this.pagSeguro.vlTotalSaldoFundos = this.pagSeguroService.vlSaldoLiquido;
        vlSaldo = this.pagSeguro.vlTotalAux - this.pagSeguroService.vlSaldoLiquido;
      } else {
        this.pagSeguro.vlTotalSaldoFundos = 0;
      }
      this.pagSeguro.vlTotal = UtilsService.getEnToBr('' + vlSaldo);

    } else {

      this.pagSeguro.vlTotal = UtilsService.getEnToBr('' + this.pagSeguro.vlTotalAux);
      this.pagSeguro.vlTotalSaldoFundos = 0;
    }

    console.log('Depois -- ');
    console.log('Total Original: ' + this.pagSeguro.vlTotalAux);
    console.log('Total Cartao Credito: ' + this.pagSeguro.vlTotal);
    console.log('Total Fundos: ' + this.pagSeguro.vlTotalSaldoFundos);
    console.log('Total Credito + Fundos: ');
    console.log(parseFloat(this.pagSeguro.vlTotalSaldoFundos) + UtilsService.getBrToEn(this.pagSeguro.vlTotal));

    console.log('isCarteira' + this.pagSeguro.servico.isCarteira);
    if (!this.pagSeguro.servico.isCarteira) {
      this.onPaymentMethods(this.pagSeguro.vlTotal);
    }

    console.log('onUsarSaldo.FIM');
  }

  public isFormCardCreditNoDisabled(): Boolean {
    return UtilsService.getBrToEn(this.pagSeguro.vlTotal) > 0 ? false : true;
  }

}
