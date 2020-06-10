import { Component, OnInit } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';

import { map } from 'rxjs/operators';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController } from '@ionic/angular';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.page.html',
  styleUrls: ['./listar.page.scss'],
})
export class ListarPage implements OnInit {

  listProdutos: any[];
  produtosLength: number;

  public params: any;

  public urlImagemProduto = this.empresasService.urlService.getUrl();

  constructor(
    private http: HttpClient,
    private empresasService: EmpresasService,
    public passIdService: PassIdService,
    private navController: NavController
  ) {
    console.log('constructor');
    console.log(this.empresasService);
    this.params = this.empresasService.params;
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.onListProdutos();
    }
  }

  public onListProdutos() {
    console.log('onListProdutos');

    this.empresasService.urlService.exibirLoading('Buscando produtos...');

    // const cdEmpresa = this.empresaService.params.cdEmpresa;
    const cdEmpresa = this.empresasService.params.cdEmpresa;
    // https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-empresa/2
    const url: string = this.empresasService.urlService.getUrl() + 'vitrine/list-produtos/cd-empresa/' + cdEmpresa;

    console.log(url);
    this.empresasService.http.get(url)
      /*.pipe(map(res => res.json()))*/
      .subscribe(
        (listDados: any) => {
          console.log(listDados);
          this.empresasService.urlService.fecharLoding();
          this.listProdutos = listDados;
          this.produtosLength = listDados.length;
          /*
          if (listDados.length > 0) {
            // console.log(this.listProdutos);
          } else {
            this.empresasService.urlService.presentAlert('Atenção!',
            'Não existe produto relacionado ao pedido ' + cdPedido.padStart(6, 0) + '!');
          }
          */
        });
  }

  public onCadastrar() {
    console.log('onCadastrar');
    console.log(this.empresasService.params);
    // this.empresasService.params = {};
    // this.empresasService.params.cdEmpresa = cdEmpresa;
    // this.empresasService.params.cdUsuario = this.passIdService.getPassId().idUsuario;
    this.navController.navigateRoot('empresa-tabs/produto-cadastrar');
  }

  public onAlterar(produto: any) {
    console.log('onAlterar.produto: ');
    console.log(produto);
    console.log(this.empresasService.params);
    // this.empresasService.params = {};
    // this.empresasService.params.cdEmpresa = cdEmpresa;
    // this.empresasService.params.cdUsuario = this.passIdService.getPassId().idUsuario;
    this.navController.navigateRoot('empresa-tabs/produto-alterar');
  }

}
