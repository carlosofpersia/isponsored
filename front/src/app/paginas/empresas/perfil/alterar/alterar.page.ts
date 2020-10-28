import { Component, Input, OnInit, ViewChild, ElementRef, Output, Injectable } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators} from '@angular/forms';
import { EmpresasService } from '../../empresas.service';
import { PhotoService } from 'src/app/provider/photo.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { OverlayEventDetail } from '@ionic/core';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { ModalGoogleMapsPage } from '../modal-googlemaps/modal-google-maps.page';
import { Event } from '@angular/router';

@Component({
  selector: 'app-alterar',
  templateUrl: './alterar.page.html',
  styleUrls: ['./alterar.page.scss'],
})
export class AlterarPage implements OnInit {

  public imgSemFoto: string = '../../assets/icon/ionic.png';

  public imageResponse: any = [];
  public objEmpresa: any;
    
  public empresaForm: any;
  public registerForm: FormGroup;  
  public submitted = false;
  
  @ViewChild('signupSlider') signupSlider: any;
  public indexSignupSlider: any = null;

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private empresaService: EmpresasService,
              private enderecoService: EnderecoService,
              private navController: NavController,
              private modalController: ModalController,
              public photoService: PhotoService,
              private passIdService: PassIdService,
              private googleMapsService: GoogleMapsService,
              public formBuilder: FormBuilder) {


                console.error(this.empresaService.objEmpresa);

      this.objEmpresa = {};
      this.objEmpresa.endereco = {};
      this.photoService.arrPhoto = [];

      this.registerForm = formBuilder.group(this.empresaService.validateEmpresaForm);

      // this.objEmpresa.noRazaoSocial = '@todo setando campo!';

  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  onSave($event: any) {

    console.log($event.target);


    this.submitted = true;
    this.empresaForm = this.registerForm.controls;

    if( !this.registerForm.valid ) {
      return this.empresaService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }


    // success 
    this.submitted = false;

  }

  onVoltar() {
    this.navController.navigateBack('/empresa-tabs/detalhes');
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

  public onModalGoogleMaps() {
    this.presentModalGoogleMaps({});
/*
    if (this.empresaService.params &&
      this.empresaService.params &&
      this.empresaService.params.enderecos &&
      this.empresaService.params.enderecos.length > 0) {
      const objEmpresa = this.empresaService.params.objEmpresa;
      this.presentModalGoogleMaps(objEmpresa);
    } else {
      return this.empresaService.urlService.presentAlert('Atenção!', 'Problema ao acessar google maps!');
    }
*/
  }

  async presentModalGoogleMaps(objEmpresa: any) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalGoogleMapsPage,
      componentProps: {}
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log('The result:', detail.data);
      }
    });
    return await modal.present();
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
  
  public onTrashPicture(i: number) {

    console.warn('onTrashPicture');
    console.log('index: ' + i);
  }

}
