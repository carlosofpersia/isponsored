import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../../provider/url.service';
//import { Http } from '@angular/http';
import { HttpClient } from '@angular/common/http';
import { PassIdService } from '../../../../provider/pass-id.service';
import { UsuariosService } from '../../../../provider/usuarios.service';

@Component({
  selector: 'app-detalhes',
  templateUrl: './detalhes.page.html',
  styleUrls: ['./detalhes.page.scss'],
})
export class DetalhesPage implements OnInit {

  publicusuario: any;

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public http: HttpClient,
    public passIdService: PassIdService,
    public usuariosService: UsuariosService

  ) {
/*
    this.usuariosService.params = {
      usuario: {
        cdUsuario: '',
        isAtivo: false,
        nome: '',
        cpf: '',
        email: '',
        dtNascimento: '',
        descricao: '',
        telefone: {
          id: '',
          ddd: '',
          telefone: '',
          ramal: ''
        },
        endereco: {
          postalCode: '',
          street: '',
          number: '',
          complement: '',
          district: '',
          city: '',
          state: '',
          country: ''
        }
      }
    };
*/
  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      //this.onDetalhes();
    }
  }
  /*
    public onDetalhes( cdEmpresa : number ) {
      this.empresasService.params = {};
      this.empresasService.params.cdEmpresa = cdEmpresa;
      this.empresasService.params.cdUsuario = this.passIdService.getPassId().cdUsuario;
      this.navController.navigateRoot('empresa-tabs');
    }
  
    private getEmpresas() {
      this.empresasLength = 0;
      this.empresasService.urlService.exibirLoading("Buscando empresas...");
      let cdUsuario: number = this.passIdService.getPassId().cdUsuario;
      console.log(cdUsuario);
      let url: string = this.empresasService.urlService.getUrl() + 'empresa/list.php?cdUsuario=' + cdUsuario;
      this.empresasService.http.get(url)
        .pipe(map(res => res.json()))
        .subscribe(
          listDados => {
            this.empresasService.urlService.fecharLoding();
            this.empresasList = listDados;
            this.empresasLength = listDados.length;
          });
    }
  */
  public onEdit() {
    console.log('onEdit');

    console.log(this.usuariosService);
    this.navController.navigateForward('usuario-editar');
  }

}
