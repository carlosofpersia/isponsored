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

  public onRequisicaoSenha($event: any) {
    console.log('onRequisicaoSenha');
    // console.log($event.target.value);
    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;
    if (!this.registerForm.valid) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    console.log(this.usuarioForm.txEmail.value);
    console.log(this.usuarioForm.noNome.value);




    //curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"61996711594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "resenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php

/*
    const url: string = this.urlService.getUrl() + 'usuario/save-novo.php';
    this.http.post(url, JSON.stringify(data)).pipe().subscribe((result: any) => {
      const success = result;

      if( result.status == 200 ) {
        
      }

      
      if( success.success ) {
        this.urlService.presentAlert('Sucesso!', success.message);
        return this.navController.navigateRoot('home');
      } else {
        this.urlService.presentAlert('Problema!', success.message);
      }
    }, (error: any) => {
        console.log('error!');
        const success = error;
        this.urlService.presentAlert('Error!', success.message);
      });

*/

  }

  public onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }

}
