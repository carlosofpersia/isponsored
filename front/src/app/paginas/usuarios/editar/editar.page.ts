import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../provider/url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { PassIdService } from '../../../provider/pass-id.service';

import { map } from 'rxjs/operators';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
})
export class EditarPage implements OnInit {

  public usuario: any = {
    cdUsuario: 0,
    nome: '',
    email: '',
    cpf: '',
    telefone: '',
    dtNascimento: (new Date()).toISOString(),
    descricao: '',
    endereco: {
      postalCode: '',
      street: '',
      number: '',
      complement: '',
      district: '',
      city: '',
      state: '',
      country: '',
    }
  };

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public passIdService: PassIdService,
    public http: HttpClient
  ) { }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      this.onUsuario();
    }
  }

  public onUsuario() {
    console.log('onUsuario');
    let cdUsuario: number = this.passIdService.getPassId().idUsuario;
    this.usuario.cdUsuario = cdUsuario;
    console.log(this.usuario);
  }

  public onChangePostalCode(ev: any) {
    if (this.usuario.endereco.postalCode != '') {
      this.urlService.exibirLoading("Buscando Endereço...");
      const postalCode = (this.usuario.endereco.postalCode).replace(/[^0-9]/, '');
      let url: string = "https://viacep.com.br/ws/" + postalCode + "/json/";
      this.http.get(url, {})
        /*.pipe(map(res => res.json()))*/
        .subscribe(
          listDados => {
/*
            this.urlService.fecharLoding();
            console.log(listDados);
            this.usuario.endereco = {
              postalCode: this.usuario.endereco.postalCode,
              street: listDados.logradouro,
              number: '',
              complement: listDados.complemento,
              district: listDados.bairro,
              city: listDados.localidade,
              state: listDados.uf,
              country: (listDados.uf != '' ? 'Brasil' : '')
            };
            */
          });
    }
  }

  public onSave(ev: any) {
    console.log('onSave');
    console.log(ev);

    let data = this.usuario;
    console.log(data);

    //curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"61996711594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "resenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php
    /*
        const url: string = this.urlService.getUrl() + 'usuario/save-edit.php';
        this.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
          const success = result.json();
          if (success.success) {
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
    
          */
  }

  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('usuario-tabs');
  }

}
