import { Component, OnInit } from '@angular/core';
import { Router, RouterEvent } from '@angular/router';
import { EmpresasService } from '../empresas.service';
import { PassIdService } from '../../../provider/pass-id.service';
import { map } from 'rxjs/operators';
import { NavController } from '@ionic/angular';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.page.html',
  styleUrls: ['./listar.page.scss'],
})
export class ListarPage implements OnInit {

  public empresasList: any[];
  public empresasLength: number;

  constructor(
    public empresasService: EmpresasService,
    public passIdService: PassIdService,
    private navController: NavController
  ) {
    this.empresasLength = 0;
    this.empresasList = [];
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.getEmpresas();
    }
  }

  private getEmpresas() {
    console.log('ListarPage.getEmpresas');
    this.empresasLength = 0;
    this.empresasService.urlService.exibirLoading('Buscando empresas...');
    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    const url: string = this.empresasService.urlService.getUrl() + 'companies/list/user/' + cdUsuario;

    console.info(url);

    this.empresasService.http.get(url).subscribe(
      (listDados: any) => {
        console.log('cadu!');
        console.log('listDados!');

        this.empresasService.urlService.fecharLoding();
        this.empresasList = listDados.data;
        this.empresasLength = (listDados.data).length;
      });
  }

  public onDetalhes(cdEmpresa: number) {
    console.log('empresas.onDetalhes: ' + cdEmpresa);

    this.empresasService.urlService.exibirLoading('Buscando empresa...');
    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    const url: string = this.empresasService.urlService.getUrl() + 'companies/view/' + cdEmpresa + '/user/' + cdUsuario;
    console.info(url);
    this.empresasService.http.get(url).subscribe(
      (listDados: any) => {
        if (listDados.success == true) {
          this.empresasService.params = {};
          this.empresasService.params = listDados.data;
          this.navController.navigateRoot('empresa-tabs');
        } else {
          return this.empresasService.urlService.presentAlert('Atenção!', 'Ocorreu um problema. Reinicie o APP!');
        }
        this.empresasService.urlService.fecharLoding();
      });
  }

  public onCadastrar() {
    this.navController.navigateForward('empresa-cadastrar');
  }

  public onExcluir(cdEmpresa: number) {

    this.empresasService.urlService.presentAlert('Atenção!', 'Em desenvolvimento!');

  }

}
