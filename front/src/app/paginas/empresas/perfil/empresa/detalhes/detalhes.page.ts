import { Component, OnInit } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';
import { map } from 'rxjs/operators';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController, ModalController } from '@ionic/angular';
import { ModalTelefonesPage } from '../modal-telefones/modal-telefones.page';
import { OverlayEventDetail } from '@ionic/core';
import { ModalEnderecosPage } from '../modal-enderecos/modal-enderecos.page';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss'],
})
export class DetalhesPage implements OnInit {

  public objEmpresa: any = {};
  public cdEmpresa: number;

  constructor(
    private http: HttpClient,
    public empresasService: EmpresasService,
    public passIdService: PassIdService,
    private navController: NavController,
    private modalController: ModalController
  ) {

  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      this.cdEmpresa = this.empresasService.params.cdEmpresa;
      this.getEmpresa();
    }
  }

  private getEmpresa() {
    console.log('getEmpresa');
    this.empresasService.urlService.exibirLoading("Buscando Empresa...");
    const cdEmpresa = this.cdEmpresa;
    const cdUsuario = this.empresasService.params.cdUsuario;
    const url: string = this.empresasService.urlService.getUrl() + '/empresa/detail.php?cdEmpresa=' + cdEmpresa + '&cdUsuario=' + cdUsuario;
    this.empresasService.http.get(url)
      /*.pipe(map(res => res.json()))*/
      .subscribe(
        listDados => {
/*
          this.empresasService.urlService.fecharLoding();
          this.empresasService.params.listDados = listDados;
          this.objEmpresa = listDados.dados;
*/
        });
  }

  public onAddEmpresa() {
    console.log('onAddEmpresa');
  }

  public onModalTelefones() {
    if (this.empresasService.params &&
      this.empresasService.params.listDados &&
      this.empresasService.params.listDados.telefones &&
      this.empresasService.params.listDados.telefones.length > 0) {
      const listTelefones = this.empresasService.params.listDados.telefones;
      this.presentModalTelefones(listTelefones);
    } else {
      return this.empresasService.urlService.presentAlert('Atenção!', 'Não existem telefones relacionados a empresa!');
    }
  }

  public onModalEnderecos() {
    if (this.empresasService.params &&
      this.empresasService.params.listDados &&
      this.empresasService.params.listDados.enderecos &&
      this.empresasService.params.listDados.enderecos.length > 0) {
      const listEnderecos = this.empresasService.params.listDados.enderecos;
      this.presentModalEnderecos(listEnderecos);
    } else {
      return this.empresasService.urlService.presentAlert('Atenção!', 'Não existem endereços relacionados a empresa!');
    }
  }

  async presentModalTelefones(listTelefones) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalTelefonesPage,
      componentProps: {
        'listTelefones': listTelefones
      }
    });

    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
      }
    });
    return await modal.present();
  }

  async presentModalEnderecos(listEnderecos) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalEnderecosPage,
      componentProps: {
        'listEnderecos': listEnderecos
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
      }
    });
    return await modal.present();
  }
}