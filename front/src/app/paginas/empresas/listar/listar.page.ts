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

  public onDetalhes( cdEmpresa: number ) {
    this.empresasService.params = {};
    this.empresasService.params.cdEmpresa = cdEmpresa;
    this.empresasService.params.cdUsuario = this.passIdService.getPassId().cdUsuario;
    this.navController.navigateRoot('empresa-tabs');
  }

  private getEmpresas() {
    this.empresasLength = 0;
    this.empresasService.urlService.exibirLoading('Buscando empresas...');
    const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    const url: string = this.empresasService.urlService.getUrl() + 'empresa/list.php?cdUsuario=' + cdUsuario;

    console.info(url);

    this.empresasService.http.get(url).subscribe(
        (listDados: any) => {
          this.empresasService.urlService.fecharLoding();
          this.empresasList = listDados;
          this.empresasLength = listDados.length;
        });
  }

  public onCadastrar() {
    this.navController.navigateForward('empresa-cadastrar');
  }

}
