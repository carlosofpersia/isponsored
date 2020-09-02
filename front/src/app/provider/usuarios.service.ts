import { Injectable } from '@angular/core';
import { Validators, FormBuilder } from '@angular/forms';
import { ValidacoesFormService } from './validacoes.form.service';

@Injectable({
  providedIn: 'root'
})

export class UsuariosService {

  public params: {
    usuario: {
      cdUsuario: string,
      isAtivo: boolean,
      noNome: string,
      nuCpf: string,
      txEmail: string,
      dtNascimento: string,
      txSobremim: string,
      txTelefoneCompleto: any,
      txTelefone: {
        id: string,
        ddd: string,
        telefone: string,
        ramal: string
      },
      txEndereco: {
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
    }
  };

  public validateUsuarioForm: any = {
    noNome: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(80)
      , Validators.pattern('.+')])],
    txEmail: ['', Validators.compose([Validators.required, Validators.email])],
    txTelefoneCompleto: ['', Validators.compose([Validators.required])],
    dtNascimento: ['', Validators.compose([Validators.required])],
    txSenha: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(12)])],
    txResenha: ['', Validators.compose([Validators.required])]
  };

  public validateLoginForm: any = {
    txEmail: ['', Validators.compose([Validators.required, Validators.email])],
    txSenha: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(12)])]
  };

  public validateEsqueciSenhaForm: any = {
    noNome: ['', Validators.compose([Validators.required
      , Validators.minLength(3)
      , Validators.maxLength(80)
      , Validators.pattern('.+')])],
    txEmail: ['', Validators.compose([Validators.required, Validators.email])]
  };

  constructor() { }

  public getFormBuild(formBuilder: FormBuilder): any {
    return formBuilder.group(this.validateUsuarioForm,
      {
        validator: ValidacoesFormService.senhasCombinam
      });
  };

}
