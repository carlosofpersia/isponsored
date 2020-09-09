import { Component, OnInit, Input, Output } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../../provider/url.service';
//import { Http } from '@angular/http';
import { HttpClient } from '@angular/common/http';
import { PassIdService } from '../../../../provider/pass-id.service';
import { UsuariosService } from '../../../../provider/usuarios.service';
import { ActivatedRoute } from '@angular/router';
import { EventEmitter } from 'events';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss'],
})
export class DetalhesPage implements OnInit {

  public objUsuario: any = {
    cdUsuario: Number
  };

  public isUsuarioPerfil: boolean = false;

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public passIdService: PassIdService,
    private route: ActivatedRoute,
    public usuariosService: UsuariosService
  ) {
    console.log('DetalhesPage.constructor');
  }

  ngOnInit() {
    console.log('DetalhesPage.ngOnInit');

    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      const cdUsuario = parseInt(this.passIdService.getPassId().cdUsuario, 10);
      let paramCdUsuario: any = this.route.snapshot.paramMap.get('cdUsuario');
      paramCdUsuario = parseInt(paramCdUsuario, 10);
      this.isUsuarioPerfil = false;
      if (paramCdUsuario === cdUsuario) {
        this.isUsuarioPerfil = true;
      }
      this.onDetalhes(paramCdUsuario);
    }
  }

  private onDetalhes(cdUsuario: number) {
    console.log('onDetalhes');
    this.urlService.exibirLoading("Buscando usuario...");
    let data: any = {
      cdUsuario: cdUsuario
    }
    let url: string = this.urlService.getUrl() + 'auth/usuario/perfil';
    this.usuariosService.http.post(url, data).subscribe((listDados: any) => {
      this.objUsuario = listDados.data;
      this.usuariosService.params = this.objUsuario;
      this.urlService.fecharLoding();
    });
  }

  public onEdit() {
    console.log('onEdit');

    console.log(this.usuariosService);
    this.navController.navigateForward('usuario-editar');
  }


  ngOnDestroy() {
    console.log('5. ngOnDestroy');
    // this.usuariosService.params = null;

  }

}
