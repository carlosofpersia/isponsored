import { Component, OnInit } from '@angular/core';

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

  public listTipoPedidos: any[];
  public listEmpresas: any[];
  public listProdutos: any[];
  public listCategorias: any[];
  public produtosLength: number;

  public urlImagemEmpresa = this.campanhasService.urlService.getUrl();
  

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };


  public params: {
    empresa: {
      cdEmpresa: number
    },
    cliente: {
      cdUsuario: number
    },
    carteira: {
      vlSaldo: any
    }
    pedido: {
      idTipoPedido: number,
      vlTotalProduto: number,
      vlTotalFrete: number,
      qtde: number,
      hasPedido: boolean,
      formComprar: any[],
      formSponsorme: any
    },
    categoria: {
      cdCategoria: number
    },
  };

  constructor(private http: HttpClient,
              private navController: NavController,
              private campanhasService: CampanhasService,
              private passIdService: PassIdService,
              private pagSeguroService: PagSeguroService,
              public modalCtrl: ModalController) {

    console.log('LojaPage.constructor.campanha' + this.pagSeguroService.vlSaldoLiquido);
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      this.loadInit();

      // this.getListTipoPedidos();
      // tratar isso pois nao existe mais, quem resolve agora e o proprio produto.
      this.params.pedido.idTipoPedido = 2;

      console.log('LojaPage.ngOnInit.campanha' + this.pagSeguroService.vlSaldoLiquido);
      this.getEmpresas();
      // this.getProdutosAll(0);
    }
  }
  
  slidesDidLoad(slides: IonSlides) {  
    slides.startAutoplay();
  }
  
  async openDocument(produto) {
    const urlImagemProduto: any = this.urlImagemEmpresa;
    const modal = await this.modalCtrl.create({
      component: ModalImagensComponent,
      componentProps: {
        urlImagemProduto,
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


  listProdutosOutput($e) {
    console.log('listProdutosOutput');
    console.log($e);

    this.listProdutosOutput = $e;
  }

  public onChangeTipoPedido(ev: any) {
    console.log('onChangeTipoPedido');
    const objPedido = ev.target.value;
    this.params.pedido.formComprar = [];
    this.params.pedido.formSponsorme = {};
    if (this.params.pedido.idTipoPedido === 0) {
      this.getEmpresas();
    }
    this.params.pedido.idTipoPedido = (objPedido).idTipoPedido;
  }

  public onChangeComprar(ev: any, produto) {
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

    const index = (this.params.pedido.formComprar).findIndex((obj) => {
      return obj.cdProduto === produto.cdProduto;
    }, produto);
    console.log('onChangeComprar.index:' + index);
    if (index > -1) {
      this.params.pedido.formComprar[index] = produto;
    } else {
      this.params.pedido.formComprar.push(produto);
    }

    // this.listProdutos[index].isChecked = produto.isChecked;
    console.log(this.params);
    console.log(produto);
  }

  public onChangeSponsorme(ev: any, produto) {
    this.params.pedido.formSponsorme = produto;
  }

  private getEmpresas() {
    console.log('getEmpresas');
    this.produtosLength = 0;
    const urlService = this.campanhasService.urlService;
    urlService.exibirLoading('Buscando empresas...');
    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;

    const txLatitude = '5';
    const txLongitude = '5';

    const url: string = urlService.getUrl() + 'vitrine/combo-empresas/cd-usuario/' 
    + cdUsuario + '/tx-latitude/' + txLatitude + '/tx-longitude/' + txLongitude + '/pagina/0';

    console.warn(url);

    this.campanhasService.http.get(url, {})
      .subscribe(
        (listDados: any) => {
          const listEmpresas = {
            cdEmpresa: 0,
            noEmpresa: 'Todas!',
            nuCpf: '',
          };
          // (listDados.empresas).push(listEmpresas);
          (listDados.empresas).forEach((element: any) => {
            let index = (listDados.imagensEmpresa[element.cdEmpresa]).findIndex((elementIndex: any) => {
              return elementIndex.isMain === true;
            });

            element.imagem = listDados.imagensEmpresa[element.cdEmpresa][index];
          });

          console.error(listDados);
          let objEmpresa: any = {};
          objEmpresa.cdEmpresa = listDados['cdEmpresa'];
          console.info(objEmpresa);
          this.listCategorias = [];
          this.onChangeEmpresa(objEmpresa);

          this.listEmpresas = listDados.empresas;

          this.params.pedido.hasPedido = listDados.pedido.hasPedido;
          this.params.pedido.qtde = listDados.pedido.qtde;
          this.listCategorias = [
            {
              cdCategoria: 0,
              noCategoria: 'Nenhuma categoria'
            }
          ];

          // Produtos gerais, melhorar isso.
          this.listProdutos = (listDados.produtos).map((obj: any) => {

            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.cdProduto === obj.cdProduto;
            }, obj);

            console.log('getProdutos.index: ' + index);
            if (index > -1) {
              obj.isChecked = this.params.pedido.formComprar[index].isChecked;
            } else {
              obj.isChecked = false;
            }
            return obj;
          }, this.params.pedido.formComprar);
          this.produtosLength = (listDados.produtos).length;

console.warn(this.listProdutos);

        }, (err: any) => {
          const success = err.json();
          urlService.fecharLoding();
          urlService.presentAlert('Error!', success.message);
        }, () => {
          urlService.fecharLoding();
        });
  }

  private getListTipoPedidos() {
    this.params.pedido.idTipoPedido = 0;
    this.listTipoPedidos = PagSeguroService.tipoPedido;
  }

  public onClickComboEmpresa() {
    this.produtosLength = 0;
  }

  public onChangeEmpresa(empresa: any) {

    const objEmpresa = empresa;
    const urlService = this.campanhasService.urlService;

    this.params.pedido.formComprar = [];
    this.params.pedido.formSponsorme = {};
    this.listCategorias = [
      {
        cdCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];

    if (this.params.pedido.idTipoPedido === 0) {
      this.campanhasService.urlService.presentAlert('Atenção!', 'Informe a forma que deseja adquirir o produto.');
      return false;
    }

    this.params.categoria.cdCategoria = null;
    this.produtosLength = 0;
    this.params.empresa.cdEmpresa = objEmpresa.cdEmpresa;
    const url: string = urlService.getUrl() + 'vitrine/combo-categorias/cd-empresa/' + this.params.empresa.cdEmpresa;

    urlService.exibirLoading('Buscando produtos e categorias...');
    this.campanhasService.http.get(url, {})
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
    const objCategoria = $event.target.value;
    this.params.categoria.cdCategoria = objCategoria.cdCategoria;
    this.getProdutos(false);
  }

  private getProdutos(isEmpresa: any) {

    const urlService = this.campanhasService.urlService;
    urlService.exibirLoading('Buscando Produtos...');
    let url: string = urlService.getUrl() + 'vitrine';


    console.log(this.params.empresa.cdEmpresa);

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

      if (this.params
        && this.params.categoria) {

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

console.info(url);
    this.campanhasService.http.get(url, {})
      .subscribe((listDados: any) => {

console.log(listDados);

          this.listProdutos = listDados.map((obj) => {
            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            
            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.cdProduto === obj.cdProduto;
            }, obj);

            console.log('getProdutos.index: ' + index);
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

  private getProdutosAll(numPagina) {

    const urlService = this.campanhasService.urlService;
    urlService.exibirLoading('Buscando Produtos...');
    const url: string = urlService.getUrl() + 'vitrine/list-produtos/pagina/0';
    console.log(url);

    this.campanhasService.http.get(url, {})

      .subscribe((listDados: any) => {
          console.log(listDados);

          this.listProdutos = listDados.map((obj) => {
            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.cdProduto === obj.cdProduto;
            }, obj);

            console.log('getProdutos.index: ' + index);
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
      return this.campanhasService.urlService.presentAlert('Atenção!', 'Selecione uma empresa.');
    }
    this.onSave();
  }

  public onSave() {
    console.log('onSave');


    console.log(this.params.pedido);
    console.log(this.params.pedido.formComprar);
    console.log(this.params.pedido.formSponsorme);

    const urlService = this.campanhasService.urlService;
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

  private loadInit() {

    this.params = {
      empresa: {
        cdEmpresa: 0
      },
      cliente: {
        cdUsuario: 0,
      },
      carteira: {
        vlSaldo: UtilsService.getEnToBr(this.pagSeguroService.vlSaldoLiquido),
      },
      pedido: {
        idTipoPedido: 0,
        vlTotalProduto: 0,
        vlTotalFrete: 0,
        qtde: 0,
        hasPedido: false,
        formComprar: [],
        formSponsorme: {}
      },
      categoria: {
        cdCategoria: 0,
      },
    };
    this.listCategorias = [
      {
        cdCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];
    this.listTipoPedidos = [];
    this.listProdutos = [];
    this.produtosLength = 0;
  }

}
