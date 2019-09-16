import { Component, OnInit } from '@angular/core';

import { map } from 'rxjs/operators';
import { UrlService } from '../../../provider/url.service';
import { NavController } from '@ionic/angular';
import { PedidosService } from '../pedidos.service';
import { PassIdService } from '../../../provider/pass-id.service';

@Component({
  selector: 'app-pedidos-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})

export class CadastrarPage implements OnInit {

  public listEmpresas: any[];
  public pedido: any;
  public listProdutos: any[];
  public listCategorias: any[];
  public produtosLength: number;

  public urlImagemProduto = this.pedidosService.urlService.getUrl();



  public params: {
    empresa: {
      idEmpresa: number;
    },
    cliente: {
      idUsuario: number;
    },
    parcela: {
      idParcela: number;
    },
    categoria: {
      idCategoria: number,
    },
  };

  constructor(private navController: NavController,
    private pedidosService: PedidosService,
    private passIdService: PassIdService
  ) {

    this.loadInit();
  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      this.getEmpresas();
    }
  }

  public onClickEmpresa() {
    this.produtosLength = 0;
  }

  public onChangeTipoPedido(ev: any) {

    console.log('onChangeTipoPedido');

    console.log(ev.target.value);

    this.pedido.formComprar = [];
    this.pedido.formSponsorme = {};

    this.pedido.idTipoPedido = (ev.target.value).idTipoPedido;



    console.log(this.pedido);
  }

  public onChangeComprar(ev: any, produto) {

    console.log(ev.target.value);
    this.pedido.formComprar.push(produto);
  }

  public onChangeSponsorme(ev: any, produto) {

    console.log(ev.target.value);
    this.pedido.formSponsorme = produto;

  }

  async onClickSalvar() {
    console.log('onClickSalvar');
    if (this.params.empresa.idEmpresa == null) {
      return this.pedidosService.urlService.presentAlert('Atenção', 'Selecione uma empresa.');
    }
    this.onSave();
  }

  public onSave() {
    console.log('onSave');


    console.log(this.pedido);

    console.log(this.pedido.formComprar);
    console.log(this.pedido.formSponsorme);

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

  private getEmpresas() {
    this.produtosLength = 0;
    this.pedidosService.urlService.exibirLoading("Buscando empresas...");
    let cdUsuario: number = this.passIdService.getPassId().idUsuario;
    let url: string = this.pedidosService.urlService.getUrl() + 'vitrine/combo-empresas/cd-usuario/' + cdUsuario;
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.pedidosService.urlService.fecharLoding();
          console.log(listDados.empresas);
          this.listEmpresas = listDados.empresas;
          this.pedidosService.params.pedido = listDados.pedido;
          console.log(this.pedidosService.params);

          this.pedido = listDados.pedido;
          console.log(this.pedido);

          this.getListTipoPedido();

          this.listCategorias = [
            {
              idCategoria: 0,
              noCategoria: 'Nenhuma categoria'
            }
          ];
        }, (err) => {
          const success = err.json();
          this.pedidosService.urlService.presentAlert('Error!', success.message);
          this.pedidosService.urlService.fecharLoding();
        });
  }

  getListTipoPedido() {
    this.pedido.listTipoPedido = [
      {
        idTipoPedido: 1,
        noTipoPedido: 'Comprar'
      },
      {
        idTipoPedido: 2,
        noTipoPedido: 'Sponsor-ME!'
      }
    ];
  }

  public onChangeEmpresa($event: any) {

    this.listCategorias = [
      {
        idCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];

    this.pedido.idTipoPedido = 1;
    this.pedido.formComprar = [];
    this.pedido.formSponsorme = {};

    this.params.categoria.idCategoria = null;
    this.pedidosService.urlService.exibirLoading("Buscando categorias...");
    this.produtosLength = 0;
    const objEmpresa = $event.target.value;
    this.params.empresa.idEmpresa = objEmpresa.idEmpresa;
    let url: string = this.pedidosService.urlService.getUrl() + 'vitrine/combo-categorias/cd-empresa/' + this.params.empresa.idEmpresa;
    this.pedidosService.http.get(url, {})
      .pipe(map(res => res.json()))
      .subscribe(
        res => {
          console.log(this.listCategorias);
          this.listCategorias = res;
          this.getProdutos(true);
        }, (err) => {
          var errors = [];
          for (let code in err.errors) {
            errors.push(err.errors[code]);
          }
        }, () => {
          this.pedidosService.urlService.fecharLoding();
        });

  }

  public onChangeCategoria($event: any) {
    const objCategoria = $event.target.value;
    this.params.categoria.idCategoria = objCategoria.idCategoria;
    this.getProdutos(false);
  }

  private getProdutos(isEmpresa) {
    console.log(this.params);
    this.pedidosService.urlService.exibirLoading("Buscando Produtos...");
    let url: string = this.pedidosService.urlService.getUrl() + 'vitrine';
    if (isEmpresa) {
      if (this.params
        && this.params.empresa
        && this.params.empresa.idEmpresa) {
        url = url + '/list-produtos/cd-empresa/' + this.params.empresa.idEmpresa;
      } else {
        this.pedidosService.urlService.fecharLoding();
        return this.pedidosService.urlService.presentAlert('Atenção', 'Selecione uma empresa válida!');
      }
    } else {
      if (this.params
        && this.params.categoria) {
        if (this.params.categoria.idCategoria > 0) {
          url = url + '/list-produtos/cd-categoria/' + this.params.categoria.idCategoria;
        } else {
          this.pedidosService.urlService.fecharLoding();
          return this.pedidosService.urlService.presentAlert('Atenção', 'Selecione uma categoria válida!');
        }
      } else {
        return this.getProdutos(true);
      }
    }
    console.log(url);
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          console.log(listDados);
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
          this.pedidosService.urlService.fecharLoding();
        }, (err) => {
          const success = err.json();
          this.pedidosService.urlService.presentAlert('Error!', success.message);
          this.pedidosService.urlService.fecharLoding();
        });
  }

  private loadInit() {


    this.pedido = {};
    this.pedido.idTipoPedido = 1;
    this.pedido.formComprar = [];
    this.pedido.formSponsorme = {};
    this.pedidosService.params = {};
    this.pedidosService.params.pedido = {
      hasPedido: false,
      qtde: 0
    }
    this.params = {
      empresa: {
        idEmpresa: null
      },
      cliente: {
        idUsuario: null,
      },
      parcela: {
        idParcela: null,
      },
      categoria: {
        idCategoria: null,
      },
    };
    this.listCategorias = [
      {
        idCategoria: 0,
        noCategoria: 'Nenhuma categoria'
      }
    ];
    this.listProdutos = [];
    this.produtosLength = 0;
  }
}
