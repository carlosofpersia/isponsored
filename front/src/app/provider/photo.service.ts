import { Injectable } from '@angular/core';
import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Storage } from '@ionic/storage';
import { UrlService } from './url.service';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  public arrPhoto: any = [];
  public indexPhotoCapa: any = 0;

  constructor(
    private camera: Camera,
    private storage: Storage,
    private urlService: UrlService
  ) {
    this.arrPhoto = [];
  }

  onTakePicture() {
    const options: CameraOptions = {
      quality: 75,
      destinationType: this.camera.DestinationType.FILE_URI,
      saveToPhotoAlbum: true,
      encodingType: this.camera.EncodingType.JPEG,
      mediaType: this.camera.MediaType.PICTURE
    };
    this.fillArrPhoto(options, 'Abrir Camera!');
  }

  onGaleryPicture() {
    const options: CameraOptions = {
      quality: 75,
      targetHeight: 640,
      targetWidth: 640,
      sourceType: this.camera.PictureSourceType.SAVEDPHOTOALBUM,
      destinationType: this.camera.DestinationType.DATA_URL,
      mediaType: this.camera.MediaType.PICTURE,
      allowEdit: true
    };
    this.fillArrPhoto(options, 'Abrir Galeria!');
  }

  private fillArrPhoto(options: any, msgLoading: string) {
    console.log('solvedPicture');
    this.camera.getPicture(options).then((imageData) => {
      this.urlService.exibirLoading(msgLoading);
      let fileEncode = 'data:image/jpeg;base64,' + imageData;
      let cdPhoto = this.arrPhoto.length + 1;
      let cdPhotoCapa = cdPhoto;
      if ( this.arrPhoto.length > 0 && this.indexPhotoCapa != null) {
        cdPhotoCapa = this.arrPhoto[this.indexPhotoCapa].cdPhoto;
      } else {
        this.indexPhotoCapa = this.arrPhoto.length;
      }
      this.arrPhoto.push({
        'photo': fileEncode,
        'cdPhoto': cdPhoto,
        'isPhotoCapa': cdPhotoCapa === cdPhoto ? true : false,
        'pathFull': ''
      });
      this.urlService.fecharLoding();
    }), (error: any) => {
      this.urlService.presentAlert('Atenção!', 'Problema: ' + msgLoading);
    };
  }

  async onTrashPicture(index: any)
  {
    console.log('photoService.onTrashPicture');
    (index === this.indexPhotoCapa) ? this.indexPhotoCapa = null : null;
    this.arrPhoto.splice(index, 1);
    console.log(this.arrPhoto);
  }

  async onCapaProduto(indexPhotoCapa: any)
  {
    console.log('photoService.onCapaProduto');
    if( this.arrPhoto[this.indexPhotoCapa] != null ) {
      this.arrPhoto[this.indexPhotoCapa].isPhotoCapa = false;
    }
    this.indexPhotoCapa = indexPhotoCapa;
    this.arrPhoto[indexPhotoCapa].isPhotoCapa = true;
    console.log(this.arrPhoto);
  }
}
