import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, FormBuilder, FormGroup } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { UrlService } from '../../../provider/url.service';
import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { PassIdService } from '../../../provider/pass-id.service';

import { map } from 'rxjs/operators';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';

@Component({
  selector: 'app-editar',
  templateUrl: './editar.page.html',
  styleUrls: ['./editar.page.scss'],
})
export class EditarPage implements OnInit {

  @ViewChild('signupSlider') signupSlider: any;

  public submitted = false;
  public indexSignupSlider: any = null;

  public txEmailReadonly: boolean = false;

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
    private googleMapsService: GoogleMapsService,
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

    this.txEmailReadonly = true;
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

    // this.urlService.exibirLoading("Buscando Endereço...");

    this.submitted = true;
    this.usuarioForm = this.registerForm.controls;

    if (!this.registerForm.valid) {
      return this.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos. Navegue pelas abas abaixo.');
    }

    let data = this.objUsuario;
    data.txTelefoneCompleto = this.usuarioForm.txTelefoneCompleto.value;
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;
    data.noNome = this.usuarioForm.noNome.value;
    data.nuCpf = this.usuarioForm.nuCpf.value;
    data.txEmail = this.usuarioForm.txEmail.value;
    data.dtNascimento = this.usuarioForm.dtNascimento.value;
    data.txSobremim = this.usuarioForm.txSobremim.value;
    data.txDescricao = this.usuarioForm.txDescricao.value;
    data.txEndereco = {};
    data.txEndereco.postalCode = this.usuarioForm.postalCode.value;
    data.txEndereco.street = this.usuarioForm.street.value;
    data.txEndereco.number = this.usuarioForm.number.value;
    data.txEndereco.complement = this.usuarioForm.complement.value;
    data.txEndereco.streetResume = this.usuarioForm.streetResume.value;
    data.txEndereco.district = this.usuarioForm.district.value;
    data.txEndereco.city = this.usuarioForm.city.value;
    data.txEndereco.state = this.usuarioForm.state.value;
    data.txEndereco.country = this.usuarioForm.country.value;

    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    promise.then((coordinates: any) => {
      data.txEndereco.txLatitude = coordinates.lat;
      data.txEndereco.txLongitude = coordinates.lng;
    }).catch((objError: any) => {
      console.error(objError);
      this.urlService.presentAlert('Atencao!', objError.message);
    }).finally(() => {
      console.log('finally');
    });

    console.log(data);

    const url: string = this.urlService.getUrl() + 'auth/usuario/update/save';
    console.log(url);
    this.usuarioService.http.put(url, data).subscribe((result: any) => {
      if (result.success) {
        this.urlService.presentAlert('Sucesso!', result.message);
        // return this.navController.navigateRoot('home');
      } else {
        this.urlService.presentAlert('Atencao!', result.message);
      }
    }, (error: any) => {
      console.log('error!');
      this.urlService.presentAlert('Error!', error.message);
    }, () => {
      // this.urlService.fecharLoding();
    });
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
