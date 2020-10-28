import { Component, ViewChild } from '@angular/core';
import { EmpresasService } from '../empresas.service';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { NavController } from '@ionic/angular';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage {

  public objEmpresa: any;

  public empresaForm: any;
  public registerForm: FormGroup;  
  public submitted = false;

  @ViewChild('signupSlider') signupSlider: any;
  public indexSignupSlider: any = null;

  public slideOpts = {
    initialSlide: 0,
    speed: 400
  };

  constructor(private enderecoService: EnderecoService,
              private googleMapsService: GoogleMapsService,
              private navController: NavController,
              private passIdService: PassIdService,
              private empresaService: EmpresasService,
              private formBuilder: FormBuilder) {

    this.objEmpresa = {};
    this.objEmpresa.endereco = {};

    this.registerForm = formBuilder.group(this.empresaService.validateEmpresaForm);
    // this.objEmpresa = this.empresaService.params.dados;
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  public onChangePostalCode($event: any) {
    this.empresaService.urlService.exibirLoading("Buscando Endereço...");
    let numPostalCode: string = $event.target.value;
    let enderecoPromise = this.enderecoService.onChangePostalCode(numPostalCode);
    enderecoPromise.then((objSuccess: any) => {
        return this.objEmpresa.endereco = objSuccess;
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finaliCadastrarEmpresa');
      this.empresaService.urlService.fecharLoding();
    });
  }

  public onCoordinatesCurrentPosition() {
    console.info('onCurrentPosition');
    this.empresaService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    promise.then((coordinates: any) => {
      this.objEmpresa.txCurrentPosition = coordinates;
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
      this.empresaService.urlService.fecharLoding();
    });
  }

  public onSave($event: any) {
    console.log("onSave");
    console.log($event.target);

    this.submitted = true;
    this.empresaForm = this.registerForm.controls;
    console.log(this.empresaForm);
    console.log(this.objEmpresa);

    if( !this.registerForm.valid ) {
      return this.empresaService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }




    



/*

noFantasia: "Nome 1"
noRazaoSocial: "Razao 1"
nuCnpjCpf: "977.142.671-00"
nuTelefone: "(61) 99671-1594"
txResumo: "informacoes"
txDescricao: "observacao"
isDiretor: true
txCurrentPosition: LatLng
lat: -16.2144631
lng: -47.9281879
endereco:
city: "Luziânia"
complement: "br040"
country: "Brasil"
district: "Parque Alvorada I"
number: "24"
postalCode: "72.836-100"
state: "GO"
street: "Avenida VI"

*/

    // success 
    this.submitted = false;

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

  public onSlideChanged($event: any) {

    console.log("slide CHANGED", this.signupSlider.getActiveIndex());

    console.log($event.target.value);
    this.signupSlider.getActiveIndex().then((value: any) => {
      this.indexSignupSlider = value;
    });
  }

  public onVoltar() {
    this.navController.navigateBack('/empresas-listar');
  }

}
