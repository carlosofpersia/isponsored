import { Component, OnInit, Input, Inject } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CampanhasService } from '../campanhas.service';
import { OverlayEventDetail } from '@ionic/core';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { ModalGoogleMapsPage } from '../modal-googlemaps/modal-google-maps.page';

@Component({
  selector: 'modal-manter-pico-page',
  templateUrl: './modal-manter-pico.page.html',
  styleUrls: ['./modal-manter-pico.page.scss'],
})
export class ModalManterPicoPage implements OnInit {

  public urlImg = this.urlService.url;
  public imgSemFoto: string = '../../assets/icon/ionic.png';

  // Data passed in by componentProps -> parametros
  @Input() objPico: any;

  public picoForm: any;
  public registerForm: FormGroup;
  public submitted = false;

  constructor(@Inject(NavParams) public navParams: NavParams
    , private modalCtrl: ModalController
    , private campanhasService: CampanhasService
    , private googleMapsService: GoogleMapsService
    , private modalController: ModalController
    , private readonly formBuilder: FormBuilder
    , private urlService: UrlService) {

    console.log('ModalManterPicoPage.construct');

    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('objPico'));

    this.objPico = navParams.get('objPico');

    this.registerForm = this.formBuilder.group(this.campanhasService.validatePicoForm);
    this.registerForm.patchValue({
      noPico: this.objPico.noPico,
      txDescricao: this.objPico.txDescricao,
      txCurrentPosition: this.objPico.txLatitude + ', ' + this.objPico.txLongitude
    });
  }

  ngOnInit() {
    console.log('ngOnInit');
    console.log(this.navParams.data);
  }

  public closeModal() {
    this.modalCtrl.dismiss();
  }

  onSave($event: any) {
    console.log('onSavePico: ');
    console.log($event.target);

    this.submitted = true;
    const meusPeiddosForm = this.registerForm.controls;

    console.log('meusPeiddosForm');
    console.log(meusPeiddosForm);

    console.log('onSave.objPico');
    console.log(this.objPico);

    if (!this.registerForm.valid) {
      console.log('FORM FAIL!');
      return this.campanhasService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }



  }

  public onCoordinatesCurrentPosition() {
    console.info('onCoordinatesCurrentPosition');
    this.campanhasService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    promise.then((coordinates: any) => {
      this.registerForm.patchValue({
        txCurrentPosition: coordinates
      });
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
      this.campanhasService.urlService.fecharLoding();
    });
  }

  public onModalGoogleMaps(id: number) {
    this.presentModalGoogleMaps(id, {});
    /*
        if (this.campanhasService.params &&
          this.campanhasService.params &&
          this.campanhasService.params.enderecos &&
          this.campanhasService.params.enderecos.length > 0) {
          const objEmpresa = this.campanhasService.params.objEmpresa;
          this.presentModalGoogleMaps(objEmpresa);
        } else {
          return this.campanhasService.urlService.presentAlert('Atenção!', 'Problema ao acessar google maps!');
        }
    */
  }

  async presentModalGoogleMaps(id: number, objPico: any) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalGoogleMapsPage,
      componentProps: {}
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      console.log('presentModalGoogleMaps.modal.onDidDismiss');
      console.log(this.campanhasService.params);
      console.log(detail);
      if (detail !== null) {
        console.log('presentModalGoogleMaps. The result:', detail.data);
        return this.registerForm.patchValue({
          txCurrentPosition: detail.data.pinManual
        });
      }
    });
    return await modal.present();
  }



}