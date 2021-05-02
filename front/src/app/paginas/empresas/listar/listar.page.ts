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
        console.log('listDados!');
        console.log(listDados);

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

  async onExcluir(index: number, cdEmpresa: number) {
    console.log('empresas.onExcluir: ' + cdEmpresa);

    const alertResult = await this.empresasService.urlService.presentAlertConfirm('Deseja realmente excluir a empresa?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {
      if (data.data === true) {
        this.empresasService.urlService.exibirLoading('Excluindo empresa...');
        const cdUsuario: number = this.passIdService.getPassId().cdUsuario;
        const url: string = this.empresasService.urlService.getUrl() + 'companies/delete/empresa/' + cdEmpresa;
        console.info(url);
        this.empresasService.http.delete(url).subscribe((listDados: any) => {
          console.log(listDados);
          if (listDados.success == true) {

            this.empresasList.splice(index, 1);
          } else {
            this.empresasService.urlService.presentAlert('Atenção!', listDados.message);
          }
          this.empresasService.urlService.fecharLoding();
        },
          (error) => {
            console.log('error!');
            console.log(error);
            this.empresasService.urlService.presentAlert('Error!', error.message);
            this.empresasService.urlService.fecharLoding();
          });
      }
    });
  }

}
