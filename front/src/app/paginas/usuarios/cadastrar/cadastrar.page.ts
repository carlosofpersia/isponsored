import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../provider/url.service';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage implements OnInit {

  usuario: {
    nome: string,
    email: string,
    cpf: string,
    telefone: string,
    senha: string,
    resenha: string,

  } = {
    nome: '',
    email: '',
    cpf: '',
    telefone: '',
    senha: '',
    resenha: '',
  };

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public http: HttpClient
  ) {
    
  }

  ngOnInit() { }

  public onSave($event) {
    console.log('onSave');
    console.log($event);

    let data = this.usuario;

    //curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"61996711594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "resenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php

    const url: string = this.urlService.getUrl() + 'usuario/save-novo.php';
    this.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
      const success = result.json();
      if( success.success ) {
        this.urlService.presentAlert('Sucesso!', success.message);
        return this.navController.navigateRoot('home');
      } else {
        this.urlService.presentAlert('Problema!', success.message);
      }
    },
      (error) => {
        console.log('error!');
        console.log(error.json());
        const success = error.json();
        this.urlService.presentAlert('Error!', success.message);
      });
  }

  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }

}
