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

  @ViewChild('sliderImage', {static: true}) sliderImage: any;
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

  async onProdutoDetalhes(produto: any) {
    const urlImagemEmpresa: any = this.urlImagemEmpresa;
    const modal = await this.modalCtrl.create({
      component: ModalImagensComponent,
      componentProps: {
        urlImagemEmpresa,
        produto,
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
    console.log('getEmpresas');
    this.produtosLength = 0;
    const urlService = this.lojaService.urlService;
    urlService.exibirLoading('Buscando empresas...');

    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    const txLatitude = this.params.txCurrentPosition.lat;
    const txLongitude = this.params.txCurrentPosition.lng;

    const url: string = urlService.getUrl() + 'vitrine/combo-empresas/cd-usuario/'
      + cdUsuario + '/tx-latitude/' + txLatitude + '/tx-longitude/' + txLongitude + '/pagina/0';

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

  async onClickSalvar() {
    console.log('onClickSalvar');
    if (this.params.empresa.cdEmpresa == null) {
      return this.lojaService.urlService.presentAlert('Atenção!', 'Selecione uma empresa.');
    }
    this.onSave();
  }

  public onSave() {
    console.log('onSave');

    this.lojaService.params = this.params;

    const urlService = this.lojaService.urlService;
    const navController = this.navController;
    setTimeout(() => {
      (urlService).presentAlert('Sucesso!', 'Visualizar pedido.');
      return (navController).navigateRoot('carrinho-compras');
    }, 1000);

    /*
        let data: any;
        data = (JSON.parse(JSON.stringify(this.params)));
        data.produtos = (JSON.parse(JSON.stringify(this.listProdutos)));
        data.produtos.map(
          obj => {
            delete obj.codigo
            delete obj.codigo_barras,
              delete obj.descricao,
              delete obj.imagem,
              delete obj.ncm,
              delete obj.nome,
              delete obj.resumo,
              delete obj.situacao,
              delete obj.valor
          }
        );
        console.log(data);
        let cdUsuario: number = this.passIdService.getPassId().cdUsuario;
        console.log(cdUsuario);
        const url: string = this.campanhasService.urlService.getUrl() + 'vitrine/save-novo.php?cdUsuario=' + cdUsuario;
        console.log(url);
        console.log(JSON.stringify(data));
        //new Promise((resolve, reject) => {
        this.campanhasService.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
          console.log('sucesso!');
          console.log(result.json());

          const success = result.json();

          console.log(success.list[0].cdPedido);

          this.campanhasService.params = this.params;
          this.campanhasService.isReturnSuccess = true;
          this.campanhasService.params.listPedidos = success.list;

          this.campanhasService.urlService.presentAlert('Sucesso!', success.message);
          return this.navController.navigateRoot('home');

          //resolve(result.json());
        },
          (error) => {
            console.log('error!');
            console.log(error.json());
            const success = error.json();
            this.campanhasService.urlService.presentAlert('Error!', success.message);
            //reject(error.json());
          });
        //});
        //return this.navController.navigateForward('home');
        */
  }


  private onCoordinatesCurrentPosition() {
    console.info('onCurrentPosition');
    this.lojaService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    return promise;
  }

  public onSponsorme(produto: any) {

    this.lojaService.params.produto = produto;
    return this.navController.navigateRoot('sponsorme');
  }

  public onChangeComprar(ev: any, produto: any) {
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

    } else {
      this.params.pedido.vlTotalProduto = UtilsService.getEnToBr(vlTotalProduto + vlProd);
      this.params.pedido.vlTotalFrete = UtilsService.getEnToBr(vlTotalFrete + vlFrete);
      produto.isChecked = true;
    }

    const index = (this.params.pedido.formComprar).findIndex((obj: any) => {
      return obj.cdProduto === produto.cdProduto;
    }, produto);
    if (index > -1) {
      this.params.pedido.formComprar[index] = produto;
    } else {
      this.params.pedido.formComprar.push(produto);
    }

    // this.listProdutos[index].isChecked = produto.isChecked;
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
