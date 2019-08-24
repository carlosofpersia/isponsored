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
  public listProdutos: any[];
  public listClientes: any[];
  public listParcelas: any[];
  public produtosLength: number;

  public urlImagemProduto = this.pedidosService.urlService.getUrl();

  public params: {
    empresa: {
      idEmpresa: number;
      vlMinimo: number;
      vlMinimoReais: number;
      nuPrazoMaximo: number,
      dsEmailXml: string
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
    if( this.passIdService.isLogin() == false ) {
      this.navController.navigateRoot('login');
    } else {
      this.getEmpresas();
    }
  }

  public onChangeEmpresa($event: any): void {
    this.produtosLength = 0;
    const objEmpresa = $event.target.value;
    this.params.empresa.idEmpresa = objEmpresa.idEmpresa;
    this.params.empresa.vlMinimo = objEmpresa.vlMinimo;
    this.params.empresa.vlMinimoReais = objEmpresa.vlMinimoReais;
    this.params.empresa.nuPrazoMaximo = objEmpresa.nuPrazoMaximo;
    this.params.empresa.dsEmailXml = objEmpresa.dsEmailXml;
    this.getClientes();
    this.getPedidos();
  }

  public onClickEmpresa() {
    this.produtosLength = 0;
  }

  public onChangeCliente($event: any) {
    const objClientes = $event.target.value;
    this.params.cliente.idUsuario = objClientes.idUsuario;
  }

  public onChangeParcela($event: any) {
    const objParcelas = $event.target.value;
    this.params.parcela.idParcela = objParcelas.idParcela;
  }

  async onClickSalvar() {
    if (this.params.empresa.idEmpresa == null) {
      return this.pedidosService.urlService.presentAlert('Atenção', 'Selecione uma empresa.');
    }
    if (this.params.cliente.idUsuario == null) {
      return this.pedidosService.urlService.presentAlert('Atenção', 'O pedido deve ser feito para um cliente ativo.');
    }
    if (this.params.parcela.idParcela == null) {
      return this.pedidosService.urlService.presentAlert('Atenção', 'O pedido deve ter a forma do prazo de pagamento.');
    }
    let sumVlFinalProdutos: number = 0;
    for (let produto of this.listProdutos) {
      const vlProdutoUnitario:any = ((produto.valor).replace('.', '')).replace(',', '.');
      const qtdProdutoUnitario = (produto.nuQuantidade ? parseInt(produto.nuQuantidade) : 0);
      sumVlFinalProdutos += qtdProdutoUnitario * vlProdutoUnitario;
    }
    const vlMinimo = new Number(this.params.empresa.vlMinimo);
    const sumVlFinalProdutosReais = sumVlFinalProdutos.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    if (sumVlFinalProdutos >= vlMinimo) {
      let alertResult = await this.pedidosService.urlService.presentAlertConfirm('Valor total em produtos: <br/>R$ ' + sumVlFinalProdutosReais);
      alertResult.present();
      alertResult.onDidDismiss().then((data) => {
        if (data.data === true) {
          this.onSave();
        }
      });
    } else {
      return this.pedidosService.urlService.presentAlert('Atenção', 'O valor da compra ( R$ ' + sumVlFinalProdutosReais + ' ) deve ser superior ao estipulado pela empresa ( R$ ' + this.params.empresa.vlMinimoReais + ' ).');
    }
  }

  public onSave() {
    console.log('onSave');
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
    const url: string = this.pedidosService.urlService.getUrl() + 'pedido/save-novo.php?cdUsuario='+cdUsuario;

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
      return this.navController.navigateRoot('pedidos-listar');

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
  }

  private getEmpresas() {
    this.produtosLength = 0;
    this.pedidosService.urlService.exibirLoading("Buscando empresas...");
    let cdUsuario: number = this.passIdService.getPassId().idUsuario;
    let url: string = this.pedidosService.urlService.getUrl() + 'pedido/combo-empresas.php?cdUsuario=' + cdUsuario;
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.pedidosService.urlService.fecharLoding();
          this.listEmpresas = listDados;
        });
  }

  private getClientes() {
    let cdEmpresa = this.params.empresa.idEmpresa;
    let url: string = this.pedidosService.urlService.getUrl() + 'pedido/combo-clientes.php?cdEmpresa=' + cdEmpresa;
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.listClientes = listDados.clientes;
          this.listParcelas = listDados.parcelas;
        });
  }
  
  private getPedidos() {
    this.pedidosService.urlService.exibirLoading("Buscando Produtos...");
    let url: string = this.pedidosService.urlService.getUrl() + 'pedido/list-produtos.php';
    if (this.params
      && this.params.empresa
      && this.params.empresa.idEmpresa) {
      url = url + '?cdEmpresa=' + this.params.empresa.idEmpresa;
    }
    if (this.params
      && this.params.categoria
      && this.params.categoria.idCategoria) {
      url = url + '&cdCategoria=' + this.params.categoria.idCategoria;
    }
    this.pedidosService.http.get(url)
      .pipe(map(res => res.json()))
      .subscribe(
        listDados => {
          this.pedidosService.urlService.fecharLoding();
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
        });
  }

  /*
  private getCategorias(): any[] {
    return [
      {
        idCategoria: 1,
        nome: 'Categoria 1',
      },
      {
        idCategoria: 2,
        nome: 'Categoria 2',
      },
      {
        idCategoria: 3,
        nome: 'Categoria 3',
      },
      {
        idCategoria: 4,
        nome: 'Categoria 4',
      },
    ];
  }
    */

  private loadInit() {
    
    this.params = {
      empresa: {
        idEmpresa: null,
        vlMinimo: 0.00,
        vlMinimoReais: 0.00,
        nuPrazoMaximo: 0,
        dsEmailXml: null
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

    this.listClientes = [];
    this.listParcelas = [];
    this.listProdutos = [];
    this.produtosLength = 0;
  }
}
