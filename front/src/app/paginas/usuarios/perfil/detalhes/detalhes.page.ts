import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../../provider/url.service';
//import { Http } from '@angular/http';
import { HttpClient } from '@angular/common/http';
import { PassIdService } from '../../../../provider/pass-id.service';
import { UsuariosService } from '../../usuarios.service';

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

    this.usuariosService.params = {
      usuario: {
        nome: '',
        email: '',
        cpf: '',
        telefone: '',
        dtNascimento: '',
        descricao: '',
        endereco: {
          postalCode: '',
          street: '',
          number: '',
          complement: '',
          district: '',
          city: '',
          country: ''
        }
      }
    };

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
      this.empresasService.params.cdUsuario = this.passIdService.getPassId().idUsuario;
      this.navController.navigateRoot('empresa-tabs');
    }
  
    private getEmpresas() {
      this.empresasLength = 0;
      this.empresasService.urlService.exibirLoading("Buscando empresas...");
      let cdUsuario: number = this.passIdService.getPassId().idUsuario;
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
    this.navController.navigateForward('usuario-editar');
  }

}
