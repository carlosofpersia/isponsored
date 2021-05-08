import { Component, OnInit, ViewChild, Input, Output } from '@angular/core';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { UrlService } from 'src/app/provider/url.service';
import { IonSlides } from '@ionic/angular';
import { TabsPage } from '../tabs/tabs.page';
import { EventEmitter } from 'events';
import { PhotoService } from 'src/app/provider/photo.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-fotos',
  templateUrl: './fotos.page.html',
  styleUrls: ['./fotos.page.scss'],
})
export class FotosPage implements OnInit {

  public urlFull: string = this.urlService.getUrl();
  public arrImagens: any = [];

  public isUsuarioPerfil: boolean = false;

  @ViewChild('sliderImage', { static: true }) sliderImage: IonSlides;
  public slideOpts = {
    initialSlide: 0,
    speed: 400
  };

  constructor(private usuariosService: UsuariosService,
    private photoService: PhotoService,
    private passIdService: PassIdService,
    private http: HttpClient,
    private urlService: UrlService
  ) {
    console.log('FotosPage.constructor');

  }

  ngOnInit() {
    console.log('FotosPage.ngOnInit');

    if (this.usuariosService.params
      && this.usuariosService.params.arrImagens
      && (this.usuariosService.params.arrImagens).length > 0) {

      this.arrImagens = this.usuariosService.params.arrImagens;
    } else {
      this.arrImagens = [];
    }

    let cdUsuario: any = this.passIdService.getPassId().cdUsuario;
    if (this.usuariosService.params.cdUsuario === cdUsuario) {
      this.isUsuarioPerfil = true;
    } else {
      this.isUsuarioPerfil = false;
    }

    console.log(this.arrImagens);
    console.log(this.usuariosService.params.cdUsuario + ' * ' + cdUsuario);
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }

  onTakePicture() {
    console.log("FotosPage.onTakePicture");

    let promise: any = this.photoService.onTakePicture();
    promise.then((photo: any) => {

      this.onSave();

    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
    });
  }

  onGaleryPicture() {
    console.log("FotosPage.onGaleryPicture");

    let promise: any = this.photoService.onGaleryPicture();
    promise.then((photo: any) => {

      this.onSave();

    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
    });
  }

  onSave() {
    console.log('onSave');

    console.log(this.photoService);

    if (this.photoService.arrPhoto.length === 0) {
      return this.urlService.presentAlert('Atencao!', 'Adicione uma imagem.');
    }

    this.onUploadPicture();
  }

  onUploadPicture() {
    console.log('onUploadPicture');

    this.urlService.exibirLoading('Salvando imagem...');

    let data: any = {
      cdUsuario: this.passIdService.getPassId().cdUsuario,
      arrPhotos: this.photoService.arrPhoto
    }
    const url: string = this.urlService.getUrl() + 'auth/usuario/' + data.cdUsuario + '/upload/save';
    this.http.post(url, data).subscribe((result: any) => {
      console.info(result);
      if (result.success === true) {
        this.photoService.arrPhoto = [];
        let fullPath = result.data;
        for (let i in fullPath) {
          this.arrImagens.push({ txPath: fullPath[i] });
        }
        this.urlService.presentAlert('Sucesso!', result.message);
      } else {
        this.urlService.presentAlert('Atencao!', result.message);
      }
      this.urlService.fecharLoding();
    },
      (error: any) => {
        console.log(error);
        this.urlService.fecharLoding();
        this.urlService.presentAlert('Error!', error.message);
      }, () => {
        console.log('fim!');
      });
  }

  async onTrashPicture(image: any, index: any) {

    console.log('onTrashPicture');
    const alertResult = await this.urlService.presentAlertConfirm('Deseja remover a imagem?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {

      if (data.data === true) {

        let dataPhoto: any = image;
        dataPhoto.cdUsuario = this.passIdService.getPassId().cdUsuario;
        console.log(dataPhoto);
        this.urlService.exibirLoading('Removendo Imagem...');
        const url: string = this.urlService.getUrl() + 'auth/usuario/' + dataPhoto.cdUsuario + '/upload/excluir';
        console.log(url);
        this.http.post(url, dataPhoto).subscribe((result: any) => {

          if (result.success == true) {
            this.photoService.onTrashPicture(index);
            this.arrImagens.splice(index, 1);
          } else {
            this.urlService.presentAlert('Atencao!', result.message);
          }

        }, (error: any) => {
          this.urlService.presentAlert('Atencao!', error);
        }, () => {
          this.urlService.fecharLoding();
        });
      };
    });
  }

}
