import { Component, OnInit } from '@angular/core';
import { NavController, LoadingController } from '@ionic/angular';
import { FormGroup, FormBuilder } from '@angular/forms';
import { UrlService } from 'src/app/provider/url.service';
import { HttpClient } from '@angular/common/http';
import { UsuariosService } from 'src/app/provider/usuarios.service';

@Component({
  selector: 'app-esqueci-senha',
  templateUrl: './esqueci-senha.page.html',
  styleUrls: ['./esqueci-senha.page.scss'],
})
export class EsqueciSenhaPage implements OnInit {

  private href: string;
  public usuario: {
    txEmail: string
  } = {
      txEmail: ''
    };

  public submitted = false;
  public usuarioForm: any;
  public registerForm: FormGroup;

  constructor(
    public http: HttpClient,
    public urlService: UrlService,
    public navController: NavController,
    public loading: LoadingController,
    public usuarioService: UsuariosService,
    public formBuilder: FormBuilder
  ) { }

  ngOnInit() {
    this.registerForm = this.formBuilder.group(this.usuarioService.validateEsqueciSenhaForm);
  }

  public onResetaSenha($event: any) {
    console.log('onResetaSenha');
    // console.log($event.target.value);
    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;
    if (!this.registerForm.valid) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    console.log(this.usuarioForm.txEmail.value);

    // curl -H "Content-Type: application/json" -X POST -d '{"txEmail":"carloseduardophp@gmail.com"}' https://luzicity.com.br/app-sponsored/auth/usuario/forgotpassword

    let data = this.usuario;
    data.txEmail = this.usuarioForm.txEmail.value;
    const url: string = this.urlService.getUrl() + 'auth/usuario/forgotpassword';
    console.log(url);
    console.log(data);
    this.http.post(url, data).subscribe((result: any) => {
      const success = result;
      if (success.success) {
        this.urlService.presentAlert('Sucesso!', success.message);
        // return this.navController.navigateRoot('home');
      } else {
        this.urlService.presentAlert('Atencao!', success.message);

        // return this.navController.navigateRoot('home');
      }
    }, (error: any) => {
      console.log('error!');
      const success = error;
      this.urlService.presentAlert('Error!', success.message);
    });
  }


  public onCriarConta() {
    this.navController.navigateRoot('usuario-cadastrar');
  }

  public onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }

}
