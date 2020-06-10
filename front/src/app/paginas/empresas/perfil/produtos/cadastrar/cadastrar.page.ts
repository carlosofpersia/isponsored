import { Component, OnInit } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController, LoadingController, AlertController } from '@ionic/angular';

import { Crop } from '@ionic-native/crop/ngx';
import { FileTransfer, FileUploadOptions, FileTransferObject } from '@ionic-native/file-transfer/ngx';
import { PhotoService } from '../../../../../provider/photo.service';
import { ImagePicker } from '@ionic-native/image-picker/ngx';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage implements OnInit {

  public foto: any = '../../assets/icon/construcao.png';

  constructor(private empresasService: EmpresasService,
              private navController: NavController,
              private imagePicker: ImagePicker,
              public photoService: PhotoService,
              private crop: Crop,
              private navCtrl: NavController,
              private loadingController: LoadingController,
              private alertController: AlertController,
              private transfer: FileTransfer) {}

  ngOnInit() {}

  cropUpload() {
    console.log('cropUpload');
    console.log(this.empresasService);
    const cdEmpresa = this.empresasService.params.cdEmpresa;
    const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/' + cdEmpresa + '/produto/salvar-cadastro';
    console.log(url);
    this.imagePicker.getPictures({ maximumImagesCount: 1, outputType: 0 }).then((results) => {

      console.log('carloss::1');
      for (let i = 0; i < results.length; i++) {
        console.log('carloss::1: ' + i);
        this.crop.crop(results[i], { quality: 100 }).then(newImage => {
          const fileTransfer: FileTransferObject = this.transfer.create();
          const uploadOpts: FileUploadOptions = {
            fileKey: 'file',
            fileName: newImage.substr(newImage.lastIndexOf('/') + 1)
          };
          console.log('url:Novamente: ' + url);
          fileTransfer.upload(newImage, url, uploadOpts)
            .then((data) => {
              console.log(data.response);
              this.foto = newImage;
              /*
              requisição http para nossa API para atulizar o banco de
              dados na tabela de restaurante
              com URL da Imagem
              */
            });
        });
      }
    });
  }

  onSave(event: Event) {

  }

  onVoltar() {
    console.log('onVoltar');
    this.navController.navigateRoot('login');
  }
}
