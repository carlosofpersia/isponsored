import { Component, OnInit, EventEmitter, Output } from '@angular/core';

import { map } from 'rxjs/operators';
import { UrlService } from '../../../provider/url.service';
import { NavController, ModalController } from '@ionic/angular';
import { PedidosService } from '../pedidos.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { PagSeguroService } from '../../../provider/pag-seguro.service';
import { UtilsService } from '../../../provider/utils.service';
import { ModalImagensComponent } from '../../produtos/modal-imagens/modal-imagens.component';
import { OverlayEventDetail } from '@ionic/core';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-pedidos-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})

export class CadastrarPage implements OnInit {

  customActionSheetOptions: any = {
    /*
    header: 'Colors',
    subHeader: 'Select your favorite color'
    */
  };

  public listTipoPedidos: any[];
  public listEmpresas: any[];
  public listProdutos: any[];
  public listCategorias: any[];
  public produtosLength: number;

  public urlImagemProduto = this.pedidosService.urlService.getUrl();
  public params: {
    empresa: {
      idEmpresa: number
    },
    cliente: {
      idUsuario: number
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
      idCategoria: number
    },
  };

  constructor(
    private http: HttpClient,
    private navController: NavController,
    private pedidosService: PedidosService,
    private passIdService: PassIdService,
    private pagSeguroService: PagSeguroService,
    public modalCtrl: ModalController
  ) {

    this.loadInit();
    console.log('CadastrarPage.constructor.loja' + this.pagSeguroService.vlSaldoLiquido);
  }

  // @Output() listProdutosOutput: EventEmitter<any> = new EventEmitter<any>();

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      // this.getListTipoPedidos();

      this.params.pedido.idTipoPedido = 1;

      console.log('CadastrarPage.ngOnInit.loja' + this.pagSeguroService.vlSaldoLiquido);

      // this.listProdutosOutput.emit(this.params.pedido.idTipoPedido);
      this.getEmpresas();
      // this.getProdutosAll(0);
    }
  }

  async openDocument(produto) {
    const urlImagemProduto = this.urlImagemProduto;
    const modal = await this.modalCtrl.create({
      component: ModalImagensComponent,
      componentProps: {
        urlImagemProduto,
        produto
      }
    });

    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail);
      }
    });

    return modal.present();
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
    const vlPromo = produto.vlPromocional;
    const vlFrete = parseFloat(produto.vlFrete);
    let vlProd = produto.vlProduto;
    vlProd = parseFloat((vlPromo > 0) ? vlPromo : vlProd);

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
      return obj.idProduto === produto.idProduto;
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
    const urlService = this.pedidosService.urlService;
    urlService.exibirLoading('Buscando empresas...');
    const cdUsuario: number = this.passIdService.getPassId().idUsuario;
    const url: string = urlService.getUrl() + 'vitrine/combo-empresas/cd-usuario/' + cdUsuario + '/pagina/0';

    this.pedidosService.http.get(url, {})
      .subscribe(
        (listDados: any) => {

          const listEmpresas = {
            idEmpresa: 0,
            noEmpresa: 'Todas!',
            nuCpf: '',
          };
          (listDados.empresas).push(listEmpresas);
          this.listEmpresas = listDados.empresas;
          this.params.pedido.hasPedido = listDados.pedido.hasPedido;
          this.params.pedido.qtde = listDados.pedido.qtde;
          this.listCategorias = [
            {
              idCategoria: 0,
              noCategoria: 'Nenhuma categoria'
            }
          ];

          // Produtos gerais, melhorar isso.
          this.listProdutos = (listDados.produtos).map((obj) => {
            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.idProduto === obj.idProduto;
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

        }, err => {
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

  public onChangeEmpresa(ev: any) {

    const objEmpresa = ev.target.value;
    const urlService = this.pedidosService.urlService;

    this.params.pedido.formComprar = [];
    this.params.pedido.formSponsorme = {};
    this.listCategorias = [
      {
        idCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];

    if (this.params.pedido.idTipoPedido === 0) {
      this.pedidosService.urlService.presentAlert('Atenção!', 'Informe a forma que deseja adquirir o produto.');
      return false;
    }

    this.params.categoria.idCategoria = null;
    this.produtosLength = 0;
    this.params.empresa.idEmpresa = objEmpresa.idEmpresa;
    const url: string = urlService.getUrl() + 'vitrine/combo-categorias/cd-empresa/' + this.params.empresa.idEmpresa;

    urlService.exibirLoading('Buscando produtos e categorias...');
    /*.pipe(map(res => res.json()))*/
    this.pedidosService.http.get(url, {})
      .subscribe(
        (res: any) => {

          const listCategorias = {
            idCategoria: 0,
            noCategoria: 'Todas!'
          };
          res.push(listCategorias);
          this.listCategorias = res;
          this.getProdutos(true);

        }, (err: any) => {
          const errors = [];
          /*
          for (let code in err.errors) {
            errors.push(err.errors[code]);
          }
          */
        }, () => {
          urlService.fecharLoding();
        });
  }

  public onChangeCategoria($event: any) {
    const objCategoria = $event.target.value;
    this.params.categoria.idCategoria = objCategoria.idCategoria;
    this.getProdutos(false);
  }

  private getProdutos(isEmpresa) {

    const urlService = this.pedidosService.urlService;
    urlService.exibirLoading('Buscando Produtos...');
    let url: string = urlService.getUrl() + 'vitrine';


    console.log(this.params.empresa.idEmpresa);

    if (isEmpresa) {
      if (this.params
        && this.params.empresa) {

        if (this.params.empresa.idEmpresa > 0) {

          url = url + '/list-produtos/cd-empresa/' + this.params.empresa.idEmpresa;
        } else if (this.params.empresa.idEmpresa === 0) {

          url = url + '/list-produtos/pagina/0';
        } else {

          urlService.fecharLoding();
          return urlService.presentAlert('Atenção!', 'Selecione uma empresa válida.');
        }
      }
    } else {

      if (this.params
        && this.params.categoria) {

        if (this.params.categoria.idCategoria > 0) {

          url = url + '/list-produtos/cd-categoria/' + this.params.categoria.idCategoria;

        } else if (this.params.categoria.idCategoria === 0) {

          url = url + '/list-produtos/cd-empresa/' + this.params.empresa.idEmpresa;
        } else {

          urlService.fecharLoding();
          return urlService.presentAlert('Atenção!', 'Selecione uma categoria válida.');
        }
      } else {

        return this.getProdutos(true);
      }
    }

    /*.pipe(map(res => res.json()))*/
    this.pedidosService.http.get(url, {})
      .subscribe(
        (listDados: any) => {

          this.listProdutos = listDados.map((obj) => {
            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.idProduto === obj.idProduto;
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

    const urlService = this.pedidosService.urlService;
    urlService.exibirLoading('Buscando Produtos...');
    const url: string = urlService.getUrl() + 'vitrine/list-produtos/pagina/0';
    console.log(url);

    /*.pipe(map(res => res.json()))*/
    this.pedidosService.http.get(url, {})
      .subscribe(
        (listDados: any) => {

          console.log(listDados);
          this.listProdutos = listDados.map((obj) => {
            obj.vlProdutoBr = UtilsService.getEnToBr(parseFloat(obj.vlProduto));
            obj.vlFreteBr = UtilsService.getEnToBr(parseFloat(obj.vlFrete));
            obj.vlPromocionalBr = UtilsService.getEnToBr(parseFloat(obj.vlPromocional));

            const index = this.params.pedido.formComprar.findIndex((ativo) => {
              return ativo.idProduto === obj.idProduto;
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
    if (this.params.empresa.idEmpresa == null) {
      return this.pedidosService.urlService.presentAlert('Atenção!', 'Selecione uma empresa.');
    }
    this.onSave();
  }

  public onSave() {
    console.log('onSave');


    console.log(this.params.pedido);
    console.log(this.params.pedido.formComprar);
    console.log(this.params.pedido.formSponsorme);

    const urlService = this.pedidosService.urlService;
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
        let cdUsuario: number = this.passIdService.getPassId().idUsuario;
        console.log(cdUsuario);
        const url: string = this.pedidosService.urlService.getUrl() + 'vitrine/save-novo.php?cdUsuario=' + cdUsuario;
        console.log(url);
        console.log(JSON.stringify(data));
        //new Promise((resolve, reject) => {
        this.pedidosService.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
          console.log('sucesso!');
          console.log(result.json());

          const success = result.json();

          console.log(success.list[0].idPedido);

          this.pedidosService.params = this.params;
          this.pedidosService.isReturnSuccess = true;
          this.pedidosService.params.listPedidos = success.list;

          this.pedidosService.urlService.presentAlert('Sucesso!', success.message);
          return this.navController.navigateRoot('home');

          //resolve(result.json());
        },
          (error) => {
            console.log('error!');
            console.log(error.json());
            const success = error.json();
            this.pedidosService.urlService.presentAlert('Error!', success.message);
            //reject(error.json());
          });
        //});
        //return this.navController.navigateForward('home');

        */
  }

  private loadInit() {

    this.params = {
      empresa: {
        idEmpresa: 0
      },
      cliente: {
        idUsuario: 0,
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
        idCategoria: 0,
      },
    };
    this.listCategorias = [
      {
        idCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];
    this.listTipoPedidos = [];
    this.listProdutos = [];
    this.produtosLength = 0;
  }

}
