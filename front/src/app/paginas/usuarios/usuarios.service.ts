import { Injectable } from '@angular/core';
import { AlertController, LoadingController, NavController } from '@ionic/angular';
import { UrlService } from '../../provider/url.service';
import { Http, RequestOptions, Headers } from '@angular/http';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { PassIdService } from '../../provider/pass-id.service';

@Injectable({
  providedIn: 'root'
})

export class UsuariosService {

  public params: {
    usuario: {
      nome: string,
      email: string,
      cpf: string,
      telefone: string,
      dtNascimento: string,
      descricao: string,
      endereco: {
        postalCode: string,
        street: string,
        number: string,
        complement: string,
        district: string,
        city: string,
        country: string
      }
    }
  };

  public isReturnSuccess: boolean;

  constructor() {


  }



}
