import { Injectable } from '@angular/core';
import { AlertController, LoadingController, NavController } from '@ionic/angular';
import { UrlService } from './url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { PassIdService } from './pass-id.service';

@Injectable({
  providedIn: 'root'
})

export class UsuariosService {

  public params: {
    usuario: {
      cdUsuario: string,
      isAtivo: boolean,
      nome: string,
      cpf: string,
      email: string,
      dtNascimento: string,
      descricao: string,
      telefone: {
        id: string,
        ddd: string,
        telefone: string,
        ramal: string
      },
      endereco: {
        postalCode: string,
        street: string,
        number: string,
        complement: string,
        district: string,
        city: string,
        state: string,
        country: string
      }
    }
  };

  public isReturnSuccess: boolean;

  constructor() {}
}
