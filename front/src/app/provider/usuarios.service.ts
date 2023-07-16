import { Injectable } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { ValidacoesFormService } from './validacoes.form.service';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class UsuariosService {

  public params: {
    cdUsuario: number,
    isAtivo: boolean,
    isNewsletter: boolean,
    noNome: string,
    nuCpf: string,
    txEmail: string,
    dtNascimento: string,
    txSobremim: string,
    txDescricao: string,
    arrImagens: [],
    txTelefoneCompleto: any,
    txTelefone: {
      cdTelefone: number,
      ddd: string,
      telefone: string,
      ramal: string
    },
    txEndereco: {
      cdEndereco: number,
      postalCode: string,
      street: string,
      number: string,
      complement: string,
      district: string,
      city: string,
      state: string,
      country: string
    },
    txSenha: string,
    txResenha: string
  } = {
      cdUsuario: null,
      isAtivo: false,
      isNewsletter: false,
      noNome: '',
      nuCpf: '',
      txEmail: '',
      dtNascimento: (new Date()).toISOString(),
      txSobremim: '',
      txDescricao: '',
      arrImagens: [],
      txTelefoneCompleto: '',
      txTelefone: {
        cdTelefone: null,
        ddd: '',
        telefone: '',
        ramal: ''
      },
      txEndereco: {
        cdEndereco: null,
        postalCode: '',
        street: '',
        number: '',
        complement: '',
        district: '',
        city: '',
        state: '',
        country: ''
      },
      txSenha: '',
      txResenha: ''
    };

  public validateUsuarioCadastroForm: any = {
    noNome: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(80)
      , Validators.pattern('.+')])],
    nuCpf: ['', Validators.compose([Validators.required,])],
    txEmail: ['', Validators.compose([Validators.required, Validators.email])],
    txTelefoneCompleto: ['', Validators.compose([Validators.required])],
    dtNascimento: ['', Validators.compose([Validators.required,])],
    txSobremim: ['', Validators.compose([Validators.required])],
    txDescricao: ['', Validators.compose([Validators.required])],
    postalCode: [''],
    street: [''],
    number: [''],
    complement: [''],
    streetResume: [''],
    district: [''],
    city: [''],
    state: [''],
    country: [''],
    isAtivo: [''],
    isNewsletter: [''],
  };

  public validateUsuarioForm: any = {
    noNome: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(80)
      , Validators.pattern('.+')])],
    txEmail: ['', Validators.compose([Validators.required, Validators.email])],
    nuCpf: ['', Validators.compose([])],
    txTelefoneCompleto: ['', Validators.compose([Validators.required])],
    dtNascimento: ['', Validators.compose([Validators.required])],
    txSenha: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(12)])],
    txResenha: ['', Validators.compose([Validators.required])]
  };
  //, Validators.pattern(/^(\d{3}\.){2}\d{3}\-\d{2}$/)

  public validateLoginForm: any = {
    txEmail: ['', Validators.compose([Validators.required, Validators.email])],
    txSenha: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(12)])]
  };

  /*noNome: ['', Validators.compose([Validators.required
    , Validators.minLength(3)
    , Validators.maxLength(80)
    , Validators.pattern('.+')])],*/
  public validateEsqueciSenhaForm: any = {
    txEmail: ['', Validators.compose([Validators.required, Validators.email])]
  };

  constructor(public http: HttpClient) { }

  public getFormBuildUpdate(formBuilder: FormBuilder): any {
    return formBuilder.group(this.validateUsuarioCadastroForm,
      {
        validator: ValidacoesFormService.validCpf
        , nuCpf: ['', Validators.compose([Validators.required])],
      });
  };

  public getFormBuildNew(formBuilder: FormBuilder): any {
    return formBuilder.group(this.validateUsuarioForm,
      {
        validator: ValidacoesFormService.senhasCombinam
        , nuCpf: ['', Validators.compose([])],
      });
  };

}
