import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, FormBuilder, FormGroup } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../provider/url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { PassIdService } from '../../../provider/pass-id.service';

import { map } from 'rxjs/operators';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { UsuariosService } from 'src/app/provider/usuarios.service';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
})
export class EditarPage implements OnInit {

  @ViewChild('signupSlider') signupSlider: any;

  public submitted = false;
  public indexSignupSlider: any = null;

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  public usuarioForm: any;
  public registerForm: FormGroup;

  public objUsuario: any = {};

  constructor(
    public navController: NavController,
    public urlService: UrlService,
    public passIdService: PassIdService,
    public usuarioService: UsuariosService,
    private enderecoService: EnderecoService,
    public formBuilder: FormBuilder
  ) {
    this.registerForm = this.usuarioService.getFormBuildUpdate(this.formBuilder);
  }

  ngOnInit() {
    if (this.passIdService.isLogin() == false) {
      this.navController.navigateRoot('login');
    } else {
      this.onUsuario();
    }
  }

  public onUsuario() {
    console.log('onUsuario');
    // let cdUsuario: number = this.passIdService.getPassId().cdUsuario;

    this.objUsuario = this.usuarioService.params;

    console.log(this.objUsuario);
  }

  public onChangePostalCode($event: any) {
    if (this.objUsuario.txEndereco.postalCode != '') {
      this.urlService.exibirLoading("Buscando Endereço...");
      let numPostalCode: string = $event.target.value;
      let enderecoPromise = this.enderecoService.onChangePostalCode(numPostalCode);
      enderecoPromise.then((objSuccess: any) => {
        return this.objUsuario.txEndereco = objSuccess;
      }).catch((objError: any) => {
        console.error(objError);
      }).finally(() => {
        this.urlService.fecharLoding();
      });
    }
  }

  public onSave(ev: any) {
    console.log('onSave');
    console.log(ev);


    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;

    console.log(this.usuarioForm);

    if (!this.registerForm.valid) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos. Navegue pelas abas abaixo.');
    }

    let data = this.objUsuario;
    data.noNome = this.usuarioForm.noNome.value;
    data.nuCpf = this.usuarioForm.nuCpf.value;
    data.txEmail = this.usuarioForm.txEmail.value;
    data.txTelefoneCompleto = this.usuarioForm.txTelefoneCompleto.value;
    data.dtNascimento = this.usuarioForm.dtNascimento.value;
    console.log(data);

    const url: string = this.urlService.getUrl() + 'auth/usuario/alterar';
    console.log(url);

    //curl -H "Content-Type: application/json" -X POST -d '{"nome":"Sr. Donizildo", "telefone":"61996711594", "cpf":"97714267100","email":"carloseduardophp@gmail.com", "senha": "senha", "resenha":"senha"}' https://www.luzicity.com.br/public/i-pedidos/usuario/save-novo.php
    /*
        const url: string = this.urlService.getUrl() + 'usuario/save-edit.php';
        this.usuarioService.http.post(url, JSON.stringify(data)).subscribe((result: any) => {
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


  onSignupSliderNext() {
    this.signupSlider.slideNext();
    this.signupSlider.getActiveIndex().then((value: any) => {
      this.indexSignupSlider = value;
    });
  }

  onSignupSliderPrev() {
    this.signupSlider.slidePrev();
    this.signupSlider.getActiveIndex().then((value: any) => {
      this.indexSignupSlider = value;
    });
  }


  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('usuario-tabs');
  }

}
