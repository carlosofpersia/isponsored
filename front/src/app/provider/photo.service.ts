import { Injectable } from '@angular/core';
import { Camera, CameraOptions } from '@ionic-native/camera/ngx';
import { Storage } from '@ionic/storage';
import { UrlService } from './url.service';
import { rejects } from 'assert';

@Injectable({
  providedIn: 'root'
})
export class PhotoService {

  public indexPhotoCapa: any = 0;
  public arrPhoto: any[] = [];

  public photo: any = {
    photo: '',
    cdPhoto: '',
    isPhotoCapa: false,
    pathFull: '',
    cdImagem: '',
    cdProduto: ''
  };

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
      destinationType: this.camera.DestinationType.DATA_URL,
      saveToPhotoAlbum: true,
      sourceType: this.camera.PictureSourceType.CAMERA,
      encodingType: this.camera.EncodingType.PNG,
      mediaType: this.camera.MediaType.PICTURE
    };
    return this.fillArrPhoto(options, 'Abrir Camera!');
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
    return this.fillArrPhoto(options, 'Abrir Galeria!');
  }

  private fillArrPhoto(options: any, msgLoading: string) {
    console.log('fillArrPhoto');

    let promise = new Promise((resolve: any, reject: any) => {
      this.camera.getPicture(options).then((imageData) => {
        // this.urlService.exibirLoading(msgLoading);
        let fileEncode = 'data:image/jpeg;base64,' + imageData;
        let cdPhoto = this.arrPhoto.length + 1;
        let cdPhotoCapa = 0;
        if (this.arrPhoto.length > 0 && this.indexPhotoCapa != null) {
          cdPhotoCapa = this.arrPhoto[this.indexPhotoCapa].cdPhoto;
        } else {
          this.indexPhotoCapa = this.arrPhoto.length;
        }
        this.photo = {
          photo: fileEncode,
          cdPhoto: cdPhoto,
          isPhotoCapa: cdPhotoCapa === cdPhoto ? true : false,
          pathFull: '',
          cdImagem: '',
          cdProduto: ''
        }
        // this.urlService.fecharLoding();
        resolve(this.photo);
        this.arrPhoto.push(this.photo);
      }), (error: any) => {
        // this.urlService.fecharLoding();
        reject(error);
      }
    });
    return promise;
  }

  async onTrashPicture(index: any) {
    console.log('photoService.onTrashPicture');
    (index === this.indexPhotoCapa) ? this.indexPhotoCapa = null : null;
    this.arrPhoto.splice(index, 1);
    console.log(this.arrPhoto);
  }

  async onCapaProduto(indexPhotoCapa: any) {
    console.log('photoService.onCapaProduto');
    this.arrPhoto.forEach((element: any) => {
      element.isPhotoCapa = false;
    });
    this.indexPhotoCapa = indexPhotoCapa;
    this.arrPhoto[indexPhotoCapa].isPhotoCapa = true;
    console.log(this.arrPhoto);
  }
}
