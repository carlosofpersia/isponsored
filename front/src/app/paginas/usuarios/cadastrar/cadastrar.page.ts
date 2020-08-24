import { Component, OnInit } from '@angular/core';
import { NgForm, FormGroup, FormBuilder } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../provider/url.service';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { ValidacoesFormService } from 'src/app/provider/validacoes.form.service';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage implements OnInit {

  public submitted = false;
  public usuarioForm: any;
  public registerForm: FormGroup;

  public usuario: {
    noNome: string,
    txEmail: string,
    txTelefoneCompleto: string,
    dtNascimento: string,
    txSenha: string,
    txResenha: string
  } = {
    noNome: '',
    txEmail: '',
    txTelefoneCompleto: '',
    dtNascimento: '',
    txSenha: '',
    txResenha: ''
  };

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public http: HttpClient,
    public usuarioService: UsuariosService,
    public formBuilder: FormBuilder
  ) {

    this.registerForm = this.usuarioService.getFormBuild(this.formBuilder);
  }

  ngOnInit() {
    
  }

  public onSave($event: any) {

    console.log('onSave');

    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;

    console.log(this.usuarioForm);

    if( !this.registerForm.valid ) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    let data = this.usuario;
    console.log(data);

    //curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"61996711594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "resenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php


/*

    const url: string = this.urlService.getUrl() + 'usuario/save-novo.php';
    this.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
      const success = result;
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


  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }

}
