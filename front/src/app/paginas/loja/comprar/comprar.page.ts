import { Component, OnInit, ViewChild } from '@angular/core';

import { map } from 'rxjs/operators';
import { UrlService } from '../../../provider/url.service';
import { NavController, ModalController, IonSlides } from '@ionic/angular';
import { CampanhasService } from '../../campanhas/campanhas.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';
import { ModalImagensComponent } from '../../produtos/modal-imagens/modal-imagens.component';
import { OverlayEventDetail } from '@ionic/core';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { LojaService } from '../loja.service';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { LatLng } from '@ionic-native/google-maps/ngx';
import { ActivatedRoute } from '@angular/router';
import { Route } from '@angular/compiler/src/core';
import { resolve } from 'path';
import { rejects } from 'assert';
import { promises } from 'dns';
import { BarcodeService } from 'src/app/provider/barcode.service';

@Component({
  selector: 'app-loja-comprar',
  templateUrl: './comprar.page.html',
  styleUrls: ['./comprar.page.scss'],
})

export class ComprarPage implements OnInit {

  customActionSheetOptions: any = {
    /*
        header: 'Colors',
        subHeader: '#00ff00'
    */
  };

  public listEmpresas: any[];
  public listProdutos: any[];
  public listCategorias: any[];
  public produtosLength: number;

  public params: any = {};

  public imgSemFoto: string = '../../assets/icon/ionic.png';
  public urlImagemEmpresa = this.lojaService.urlService.getUrl();

  @ViewChild('sliderImage', { static: true }) sliderImage: any;
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private http: HttpClient,
    public lojaService: LojaService,
    private googleMapsService: GoogleMapsService,
    private navController: NavController,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    private barcodeService: BarcodeService,
    private route: ActivatedRoute,
    public modalCtrl: ModalController) {

    this.loadInit();
  }

  async ngOnInit() {

    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      let promiseCoordinatesCurrent = this.onCoordinatesCurrentPosition();
      promiseCoordinatesCurrent.then((coordinates: any) => {
        this.params.txCurrentPosition = coordinates;
        this.lojaService.params.txCurrentPosition = coordinates;
        let promise = this.getEmpresas();
        promise.then(result => {
          let paramCdEmpresa: any = this.route.snapshot.paramMap.get('cdEmpresa');
          if (paramCdEmpresa !== 'all') {
            paramCdEmpresa = parseInt(paramCdEmpresa, 10);
            const index = this.listEmpresas.findIndex((element: any) => {
              return element.cdEmpresa === paramCdEmpresa;
            }, paramCdEmpresa);
            this.onChangeEmpresa(this.listEmpresas[index]);
            this.params.isPico = true;
          }
        }).catch(error => { });
      }).catch((objError: any) => {
        this.lojaService.urlService.presentAlert('Atencao!', objError);
      }).finally(() => {
        this.lojaService.urlService.fecharLoding();
      });
    }
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }

  async onProdutoDetalhes(produto: any, img: any) {
    console.log(this.urlImagemEmpresa);
    const urlImagemProduto: any = this.urlImagemEmpresa;
    const modal = await this.modalCtrl.create({
      component: ModalImagensComponent,
      componentProps: {
        urlImagemProduto,
        produto,
        img
      }
    });

    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail);
      }
    });

    return modal.present();
  }

  async getEmpresas() {
    this.params.isPico = false;
    console.log('Loja.getEmpresas');
    this.produtosLength = 0;
    const urlService = this.lojaService.urlService;
    urlService.exibirLoading('Buscando empresas...');

    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    const txLatitude = this.params.txCurrentPosition.lat;
    const txLongitude = this.params.txCurrentPosition.lng;

    const url: string = urlService.getUrl() + 'vitrine/combo-empresas/cd-usuario/'
      + cdUsuario + '/tx-latitude/' + txLatitude + '/tx-longitude/' + txLongitude + '/pagina/0';

    console.log(url);
    let promise = new Promise((resolve, reject) => {
      this.lojaService.http.get(url, {})
        .subscribe(
          (listDados: any) => {

            this.listCategorias = [
              {
                cdCategoria: 0,
                noCategoria: 'Nenhuma categoria'
              }
            ];

            (listDados.empresas).forEach((element: any) => {
              let index = (listDados.imagensEmpresa[element.cdEmpresa]).findIndex((elementIndex: any) => {
                return elementIndex.isMain === true;
              });
              element.imagem = listDados.imagensEmpresa[element.cdEmpresa][index];
            });

            this.listEmpresas = listDados.empresas;
            resolve(this.listEmpresas);

            const listCategorias = {
              cdCategoria: 0,
              noCategoria: 'Todas!'
            };

            (listDados.empresaInicial.categorias).push(listCategorias);
            this.listCategorias = listDados.empresaInicial.categorias;
            console.log(listDados.empresaInicial);
            this.params.empresa.cdEmpresa = listDados.empresaInicial.cdEmpresa;
            this.params.empresa.noEmpresa = listDados.empresaInicial.noEmpresa;

            let objEmpresa: any = {};
            objEmpresa.cdEmpresa = listDados.empresaInicial.cdEmpresa;

            this.params.pedido.hasPedido = listDados.pedido.hasPedido;
            this.params.pedido.qtde = listDados.pedido.qtde;

            this.listProdutos = (listDados.produtos).map((obj: any) => {

              obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
              obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
              obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

              const index = this.params.pedido.formComprar.findIndex((ativo: any) => {
                return ativo.cdProduto === obj.cdProduto;
              }, obj);
              if (index > -1) {
                obj.isChecked = this.params.pedido.formComprar[index].isChecked;
              } else {
                obj.isChecked = false;
              }
              return obj;
            }, this.params.pedido.formComprar);
            this.produtosLength = (listDados.produtos).length;

          }, (err: any) => {
            const success = err.json();
            urlService.fecharLoding();
            urlService.presentAlert('Error!', success.message);
            reject(err);
          }, () => {
            urlService.fecharLoding();
          });
    });
    return promise;
  }

  public onChangeEmpresa(empresa: any) {
    console.log('onChangeEmpresa');

    this.loadInit();
    const objEmpresa: any = empresa;
    const urlService = this.lojaService.urlService;

    this.params.categoria.cdCategoria = null;
    this.produtosLength = 0;

    this.params.empresa = objEmpresa;

    const url: string = urlService.getUrl() + 'vitrine/combo-categorias/cd-empresa/' + objEmpresa.cdEmpresa;

    urlService.exibirLoading('Buscando produtos e categorias...');
    this.lojaService.http.get(url, {})
      .subscribe(
        (res: any) => {
          const listCategorias = {
            cdCategoria: 0,
            noCategoria: 'Todas!'
          };

          res.push(listCategorias);
          this.listCategorias = res;

          this.getProdutos(true);
        }, err => {
          const errors = [];
          /*
          for (let i in err.errors) {
            errors.push(err.errors[i]);
          }
          */
        }, () => {
          urlService.fecharLoding();
        });
  }

  public onChangeCategoria($event: any) {
    console.log('onChangeCategoria');
    const objCategoria = $event.target.value;
    this.params.categoria.cdCategoria = objCategoria.cdCategoria;
    this.getProdutos(false);
  }

  private getProdutos(isEmpresa: any) {

    const urlService = this.lojaService.urlService;
    urlService.exibirLoading('Buscando Produtos...');
    let url: string = urlService.getUrl() + 'vitrine';

    if (isEmpresa) {
      if (this.params
        && this.params.empresa) {

        if (this.params.empresa.cdEmpresa > 0) {

          url = url + '/list-produtos/cd-empresa/' + this.params.empresa.cdEmpresa;
        } else if (this.params.empresa.cdEmpresa === 0) {

          url = url + '/list-produtos/pagina/0';
        } else {

          urlService.fecharLoding();
          return urlService.presentAlert('Atenção!', 'Selecione uma empresa válida.');
        }
      }
    } else {

      if (this.params && this.params.categoria) {

        if (this.params.categoria.cdCategoria > 0) {

          url = url + '/list-produtos/cd-categoria/' + this.params.categoria.cdCategoria;

        } else if (this.params.categoria.cdCategoria === 0) {

          url = url + '/list-produtos/cd-empresa/' + this.params.empresa.cdEmpresa;
        } else {

          urlService.fecharLoding();
          return urlService.presentAlert('Atenção!', 'Selecione uma categoria válida.');
        }
      } else {

        return this.getProdutos(true);
      }
    }

    this.lojaService.http.get(url, {}).subscribe((listDados: any) => {

      this.listProdutos = listDados.map((obj: any) => {
        obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
        obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
        obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

        const index = this.params.pedido.formComprar.findIndex((ativo: any) => {
          return ativo.cdProduto === obj.cdProduto;
        }, obj);

        if (index > -1) {
          obj.isChecked = this.params.pedido.formComprar[index].isChecked;
        } else {
          obj.isChecked = false;
        }
        return obj;
      }, this.params.pedido.formComprar);
      this.produtosLength = listDados.length;
    }, err => {
      const success = err.json();
      urlService.presentAlert('Error!', success.message);
    }, () => {
      urlService.fecharLoding();
    });
  }

  async onEfetuarPagamento() {

    if (this.params == undefined
      || this.params.pedido == undefined
      || this.params.pedido.formComprar == undefined
      || this.params.pedido.formComprar <= 0) {

      this.lojaService.urlService.presentAlert('Atenção!', 'Informe pelo menos um produto.');
      return;
    }

    console.log('onEfetuarPagamento');
    if (this.params.empresa.cdEmpresa == null) {
      return this.lojaService.urlService.presentAlert('Atenção!', 'Selecione uma empresa.');
    }
    this.onSave();


    /*
        
  async onEfetuarPagamento(vlTotal: number) {

    if( this.listProdutos == undefined || (this.listProdutos.length <= 0) ) {
      this.lojaService.urlService.presentAlert('Atenção!', 'Informe pelo menos um produto.');
      return;
    }

    console.log(vlTotal);
    console.log(this.pagSeguroService.vlSaldoLiquido);

    this.pagSeguroService.pagSeguro.servico.isBarcode = true;
    this.pagSeguroService.pagSeguro.servico.isCarteira = false;

    this.pagSeguroService.pagSeguro.isActive = true;

    this.pagSeguroService.pagSeguro.vlTotal = vlTotal;
    this.pagSeguroService.pagSeguro.vlTotalAux = vlTotal;

    this.pagSeguroService.pagSeguro.listProdutosBarcode = this.listProdutos;

    this.navController.navigateForward('carteira/barcode');
  }

    */


  }

  public onSave() {
    console.log('onSave');

    this.lojaService.params = this.params;

    const urlService = this.lojaService.urlService;
    const navController = this.navController;

    let data: any = {};
    data = this.lojaService.params.pedido;

    data.vlTotalProduto = parseFloat((UtilsService.getBrToEn(data.vlTotalProduto)).toString());
    data.vlTotalFrete = parseFloat((UtilsService.getBrToEn(data.vlTotalFrete)).toString());

    data.cdEmpresa = this.params.empresa.cdEmpresa;
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;
    console.log(data);

    urlService.exibirLoading('Carregando...');

    const url: string = urlService.getUrl() + 'vitrine/gerar-pedido/user/' + data.cdUsuario;
    console.log(url);

    this.lojaService.http.post(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success) {
        urlService.presentAlert('Success!', result.message);
        navController.navigateRoot('/campanhas-tabs/meus-pedidos');
      } else {
        urlService.presentAlert('Atention!', result.message);
      }
      urlService.fecharLoding();
    }, (error: any) => {
      urlService.fecharLoding();
      urlService.presentAlert('Error!', error.message);
      console.error(error);
    }, () => {
      console.error('fim!');
    });
  }

  private onCoordinatesCurrentPosition() {
    console.info('onCurrentPosition');
    this.lojaService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    return promise;
  }

  public onSponsorme(produto: any) {

    this.lojaService.params.pedido.formComprar = [produto];
    return this.navController.navigateRoot('sponsorme');
  }

  public onChangeComprar(ev: any, produto: any, index: number) {
    const vlPromocional = produto.vlPromocional;
    const vlFrete = parseFloat(produto.vlFrete);
    let vlProd = produto.vlProduto;
    vlProd = parseFloat((vlPromocional > 0) ? vlPromocional : vlProd);

    const vlTotalProduto = parseFloat((UtilsService.getBrToEn(this.params.pedido.vlTotalProduto)).toString());
    const vlTotalFrete = parseFloat((UtilsService.getBrToEn(this.params.pedido.vlTotalFrete)).toString());
    if (!ev.target.checked) {
      this.params.pedido.vlTotalProduto = UtilsService.getEnToBr(vlTotalProduto - vlProd);
      this.params.pedido.vlTotalFrete = UtilsService.getEnToBr(vlTotalFrete - vlFrete);
      produto.isChecked = false;
      (this.params.pedido.formComprar).splice(index, 1);
    } else {
      this.params.pedido.vlTotalProduto = UtilsService.getEnToBr(vlTotalProduto + vlProd);
      this.params.pedido.vlTotalFrete = UtilsService.getEnToBr(vlTotalFrete + vlFrete);
      produto.isChecked = true;
      if (this.params.pedido.formComprar[index] != undefined) {
        this.params.pedido.formComprar[index] = produto;
      } else {
        this.params.pedido.formComprar.push(produto);
      }
    }
    // this.listProdutos[index].isChecked = produto.isChecked;
  }

  async onCompraBarcode(ev: any, produto: any, index: number) {

    if (this.pagSeguroService.pagSeguro.cdEmpresa != undefined
      && this.pagSeguroService.pagSeguro.cdEmpresa > 0
      && produto.cdEmpresa != this.pagSeguroService.pagSeguro.cdEmpresa) {
      this.lojaService.urlService.presentAlert('Atencao!', 'Nâo se pode comprar entre empresas diferentes.');
      return;
    }

    const alertResult = await this.lojaService.urlService.presentAlertConfirm(
      'Ao comprar este produto, o Sr(a) será redirecionado ao carrinho de compras.');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {
      if (data.data === true) {

        console.log(produto);
        this.barcodeService.scanDataManual = produto.nuCodigoBarras;
        this.navController.navigateRoot('loja/barcode', {});
      }
    });



  }

  private loadInit() {
    this.listCategorias = [
      {
        cdCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];
    this.listProdutos = [];
    this.produtosLength = 0;
    this.params = this.lojaService.paramsLojaInit();
    this.params.carteira.vlSaldo = UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido);
    this.lojaService.params.carteira.vlSaldo = this.params.carteira.vlSaldo;
  }

}
