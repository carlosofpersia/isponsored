import { Component, ViewChild } from '@angular/core';
import { EmpresasService } from '../empresas.service';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { NavController } from '@ionic/angular';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { FormGroup, FormBuilder, FormArray } from '@angular/forms';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage {

  public objEmpresa: any;

  public cdTelefone: string;

  public empresaForm: any;
  public registerForm: FormGroup;
  public submitted = false;

  @ViewChild('signupSlider') signupSlider: any;
  public indexSignupSlider: any = null;

  public slideOpts = {
    initialSlide: 0,
    speed: 400
  };


  get arrTelefones(): FormArray {
    return this.registerForm.get("arrTelefones") as FormArray;
  }

  get arrEnderecos(): FormArray {
    return this.registerForm.get("arrEnderecos") as FormArray;
  }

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
    } else {

      let validateEmpresaForm = this.empresaService.validateEmpresaForm;

      validateEmpresaForm.arrTelefones = this.formBuilder.array([]);
      validateEmpresaForm.arrEnderecos = this.formBuilder.array([]);
      this.registerForm = this.formBuilder.group(validateEmpresaForm);
      this.addFormTelefones(null);
      this.addFormEnderecos(null);
    }
  }


  addFormTelefones(data: any) {
    console.log('addFormTelefones');
    this.arrTelefones.push(this.empresaService.createTelefoneFormGroup(data, this.formBuilder));
    console.warn(this.registerForm.getRawValue());
  }

  deleteFormTelefones(index: any) {
    console.log('deleteArrTelefones: ' + index);
    this.arrTelefones.removeAt(index);
    console.warn(this.registerForm.getRawValue());
  }

  addFormEnderecos(data: any) {
    console.log('addFormEnderecos');
    this.arrEnderecos.push(this.empresaService.createEnderecoFormGroup(data, this.formBuilder));
    console.warn(this.registerForm.getRawValue());
  }

  deleteFormEnderecos(index: any) {

    console.log('deleteFormEnderecos: ' + index);
    this.arrEnderecos.removeAt(index);
    console.warn(this.registerForm.getRawValue());
  }

  onSave($event: any) {

    console.log($event.target);

    this.submitted = true;
    let empresaForm = this.registerForm.controls;

    if (!this.registerForm.valid) {
      return this.empresaService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    let data: any = {};
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;
    data.empresa = {};
    data.empresa.nuCnpjCpf = empresaForm.nuCnpjCpf.value;
    data.empresa.noRazaoSocial = empresaForm.noRazaoSocial.value;
    data.empresa.noFantasia = empresaForm.noFantasia.value;
    data.empresa.txInscricao = empresaForm.txResumo.value;
    data.empresa.dsEmailXml = empresaForm.txDescricao.value;

    data.telefones = {};
    data.telefones =  empresaForm.arrTelefones.value[0];

    data.enderecos = {};
    data.enderecos = empresaForm.arrEnderecos.value[0];

    const url: string = this.empresaService.urlService.getUrl() + 'companies/new/user/' + data.cdUsuario ;
    this.empresaService.http.post(url, data).subscribe((result: any) => {
      if (result.success) {
        this.empresaService.urlService.fecharLoding();
        this.empresaService.urlService.presentAlert('Success!', result.message);
        this.navController.navigateBack('/empresas-listar');
      } else {
        this.empresaService.urlService.fecharLoding();
        this.empresaService.urlService.presentAlert('Atention!', result.message);
      } 
    }, (error: any) => {
      this.empresaService.urlService.fecharLoding();
      console.error(error);
      this.empresaService.urlService.presentAlert('Error!', error.message);
    }, () => {
      console.error('fim!');
    });
    // success 
    this.submitted = false;

  }

  public onChangePostalCode($event: any, id: any) {
    console.log('onChangePostalCode');
    this.empresaService.urlService.exibirLoading("Buscando Endereço...");
    let numPostalCode: string = $event.target.value;
    let enderecoPromise = this.enderecoService.onChangePostalCode(numPostalCode);
    enderecoPromise.then((data: any) => {
      return this.arrEnderecos.controls[id].patchValue({
        // enderecoPostalCode: data.postalCode,
        enderecoStreet: data.street,
        enderecoNumber: data.number,
        enderecoComplement: data.complement,
        enderecoDistrict: data.district,
        enderecoCity: data.city,
        enderecoState: data.state,
        enderecoCountry: data.country
      });
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finaliCadastrarEmpresa');
      this.empresaService.urlService.fecharLoding();
    });
  }


  public onCoordinatesCurrentPosition(id: any) {
    console.info('onCoordinatesCurrentPosition');
    this.empresaService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    promise.then((coordinates: any) => {
      if (id != undefined || id != null) {
        this.arrEnderecos.controls[id].patchValue({
          txCurrentPosition: coordinates
        });
      } else {
        this.objEmpresa.txCurrentPosition = coordinates;
      }
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
      this.empresaService.urlService.fecharLoding();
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
