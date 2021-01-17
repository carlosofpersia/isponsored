import { Component, OnInit, Input, Inject } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { UrlService } from 'src/app/provider/url.service';
import { FormGroup, FormBuilder } from '@angular/forms';
import { CampanhasService } from '../campanhas.service';
import { OverlayEventDetail } from '@ionic/core';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { ModalGoogleMapsPage } from '../modal-googlemaps/modal-google-maps.page';
import { empty } from 'rxjs';
import { PassIdService } from 'src/app/provider/pass-id.service';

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
    , private passIdService: PassIdService
    , private urlService: UrlService) {

    console.log('ModalManterPicoPage.construct');

    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('objPico'));

    // this.objPico = navParams.get('objPico');

    this.registerForm = this.formBuilder.group(this.campanhasService.validatePicoForm);
  }

  ngOnInit() {
    console.log('ngOnInit');

    console.log(this.navParams.data);

    this.registerForm.patchValue({
      noPico: this.objPico.noPico,
      txDescricao: this.objPico.txDescricao,
      txCurrentPosition: this.objPico.txLatitude + ', ' + this.objPico.txLongitude,
      isAtivo: this.objPico.isAtivo
    });

  }

  public closeModal() {
    this.modalCtrl.dismiss(this.objPico);
  }

  onSave() {
    console.log('onSave: ');

    this.submitted = true;
    const meusPeiddosForm = this.registerForm.controls;
    let cdUsuario: number = this.passIdService.getPassId().cdUsuario;

    if (!this.registerForm.valid) {
      console.log('FORM FAIL!');
      return this.campanhasService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    let data: any = {};
    data.noPico = meusPeiddosForm.noPico.value;
    data.txDescricao = meusPeiddosForm.txDescricao.value;
    data.txCurrentPosition = meusPeiddosForm.txCurrentPosition.value;
    data.isAtivo = meusPeiddosForm.isAtivo.value;
    data.cdUsuario = cdUsuario;
    data.cdPico = this.objPico.cdPico;
    data.cdPedido = this.objPico.cdPedido;

    this.campanhasService.urlService.exibirLoading('Salvando...');
    const url: string = this.campanhasService.urlService.getUrl() + 'picos/salvar/cd-pedido/' + data.cdPedido;
    console.log(url);
    this.campanhasService.http.post(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success == true) {
        this.objPico = result.data;
        this.campanhasService.urlService.presentAlert('Sucesso!', result.message);
      } else {
        this.campanhasService.urlService.presentAlert('Atenção!', result.message);
      }
      this.campanhasService.urlService.fecharLoding();
    }, (error: any) => {
      this.campanhasService.urlService.presentAlert('Error!', error);
      this.campanhasService.urlService.fecharLoding();
    }, () => {
      this.campanhasService.urlService.fecharLoding();
    });


    this.submitted = false;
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

  public onModalGoogleMaps() {
    this.presentModalGoogleMaps();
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

  async presentModalGoogleMaps() {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalGoogleMapsPage,
      componentProps: {
        objPico: this.objPico
      }
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      console.log('presentModalGoogleMaps.modal.onDidDismiss');
      console.log(this.campanhasService.params);
      console.log(detail);
      if (detail !== null && detail.data !== null && detail.data.pinManual !== null) {
        console.log('presentModalGoogleMaps. The result:', detail.data);
        return this.registerForm.patchValue({
          txCurrentPosition: detail.data.pinManual
        });
      } else {
        console.log('Fuck you to!');
      }
    });
    return await modal.present();
  }



}