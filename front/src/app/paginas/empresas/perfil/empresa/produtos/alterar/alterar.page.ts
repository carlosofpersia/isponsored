import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../../empresas.service';
import { PassIdService } from '../../../../../../provider/pass-id.service';
import { NavController, LoadingController, AlertController } from '@ionic/angular';
import { PhotoService } from '../../../../../../provider/photo.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { UtilsService } from 'src/app/provider/utils.service';
import { BarcodeService } from 'src/app/provider/barcode.service';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

@Component({
  selector: 'app-alterar',
  templateUrl: './alterar.page.html',
  styleUrls: ['./alterar.page.scss'],
})

export class AlterarPage implements OnInit {

  @ViewChild('signupSlider') signupSlider: any;

  public imgSemFoto: string = '../../assets/icon/ionic.png';
  public produto: any;
  public produtoForm: any;
  public registerForm: FormGroup;
  public listCategorias: any[] = [];
  public listPedidoFormaCompras: any;
  public listTipoProduto: any;
  public indexSignupSlider: any = null;

  public arrCategoriasIds: string[] = [];
  public arrImagem: any[] = [];
  private cdImagemPhotoCapaAux: number = 0;

  public urlImage = this.empresasService.urlService.getUrl();

  public submitted = false;

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private empresasService: EmpresasService,
    public barcodeService: BarcodeService,
    public barcodeScanner: BarcodeScanner,
    private navController: NavController,
    public photoService: PhotoService,
    public passIdService: PassIdService,
    public formBuilder: FormBuilder) {

    this.produto = this.empresasService.objProduto;
    this.registerForm = formBuilder.group(this.empresasService.validateProdutoForm);
    this.listCategorias = this.empresasService.params.categorias;
    this.listPedidoFormaCompras = this.empresasService.params.pedidoFormaCompras;
    this.listTipoProduto = this.empresasService.params.tipoProduto;
    this.produto.arrCategorias.forEach((objCat: any) => {
      this.arrCategoriasIds.push(objCat.cdCategoria);
    });

    this.arrImagem = this.produto.arrImagem;
    this.arrImagem.forEach((element: any) => {
      if ((element.txPath).indexOf(this.urlImage) === -1) {
        return element.txPath = this.urlImage + element.txPath;
      }
    });
    console.log(this.arrImagem);
    /*
        if (this.photoService.arrPhoto.length == 0) {
          this.photoService.arrPhoto = [];
          this.arrImagem.forEach((element: any, index: number) => {
            let cdPhoto = index + 1;
            this.photoService.indexPhotoCapa = element.isCapa === true ? cdPhoto : null;
            let urlPhoto = this.empresasService.urlService.getUrl() + (element.txPath).substr(2, (element.txPath).length);
            let objPhoto: any = {};
            objPhoto.photo = urlPhoto;
            objPhoto.cdPhoto = cdPhoto;
            objPhoto.isPhotoCapa = element.isCapa ? true : false;
            objPhoto.pathFull = element.txPath;
            objPhoto.cdImagem = element.cdImagem;
            objPhoto.cdProduto = element.cdProduto;
            if (element.cdImagem > 0) {
              this.cdImagemPhotoCapaAux = element.cdImagem;
            }
            this.photoService.arrPhoto.push(objPhoto);
          });
        }
    */
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  onSave(event: Event) {

    this.submitted = true;
    this.produtoForm = this.registerForm.controls;

    if (!this.registerForm.valid) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    if (this.produto.cdPedidoFormaCompra === '' || this.produto.cdPedidoFormaCompra == 0) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe o Tipo da forma da Venda.');
    }
  
    if (this.produto.cdTipoProduto === '' || this.produto.cdTipoProduto == 0) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe o Tipo produto.');
    }

    if (this.arrCategoriasIds.length === 0) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe pelo menos uma categoria.');
    }

    if (this.arrImagem.length === 0) {
      this.empresasService.urlService.presentAlert('Atencao!', 'Adicione pelo menos uma imagem.');
    }

    this.onUploadPicture();
  }

  onUploadPicture() {
    console.log('onUploadPicture');

    this.empresasService.urlService.exibirLoading('Salvando imagem...');

    let objProduto = this.produto;

    this.photoService.arrPhoto.forEach((element: any) => {
      element.cdProduto = this.produto.cdProduto;
    });

    objProduto.isAtivo = this.produto.isAtivo;
    objProduto.isDestaque = this.produto.isDestaque;
    objProduto.arrCategorias = this.arrCategoriasIds;
    objProduto.cdImagemPhotoCapa = this.cdImagemPhotoCapaAux;
    objProduto.arrImagem = this.photoService.arrPhoto;
    console.log(objProduto);
    objProduto.vlProduto.key = UtilsService.getBrToEn(this.produto.vlProduto.value);
    objProduto.vlPromocional.key = UtilsService.getBrToEn(this.produto.vlPromocional.value);
    objProduto.vlFrete.key = UtilsService.getBrToEn(this.produto.vlFrete.value);
    objProduto.vlEntradaMinima = this.produto.vlEntradaMinima;
    let data: any = {
      cdEmpresa: this.empresasService.params.detail.cdEmpresa,
      cdUsuario: this.passIdService.getPassId().cdUsuario,
      produto: objProduto
    }
    console.log(data);
    const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/' + data.cdEmpresa + '/update';
    console.log(url);
    this.empresasService.http.put(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success) {
        this.arrImagem.forEach((element: any) => {
          if (element.cdPhoto != undefined) {
            element.cdImagem = result.data[element.cdPhoto];
            delete element.cdPhoto;
          }
        });
        console.warn(this.arrImagem);

        this.empresasService.urlService.fecharLoding();
        this.photoService.arrPhoto = [];
        this.empresasService.urlService.presentAlert('Success!', result.message);
      } else {
        this.empresasService.urlService.presentAlert('Atention!', result.message);
      }
    }, (error: any) => {
      this.empresasService.urlService.fecharLoding();
      console.error(error);
      this.empresasService.urlService.presentAlert('Error!', error.message);
    }, () => {
      console.error('fim!');
    });
  }

  async onTrashPicture(index: any, photo: any, cdProduto: any) {
    const alertResult = await this.empresasService.urlService.presentAlertConfirm('Deseja remover a imagem?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {

console.log(this.empresasService.params);

        let dataPhoto: any = {};
        dataPhoto.cdEmpresa = this.empresasService.params.detail.cdEmpresa;
        dataPhoto.cdProduto = cdProduto;
        dataPhoto.cdImagem = photo.cdImagem;

        this.empresasService.urlService.exibirLoading('Removendo Imagem...');
        const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/' + dataPhoto.cdEmpresa + '/produto/imagem/excluir';
        console.log(url);
        console.log(dataPhoto);
        this.empresasService.http.post(url, dataPhoto).subscribe((result: any) => {
          if (result.success == true) {

            this.empresasService.urlService.presentAlert('Sucesso!', result.message);

            this.arrImagem[index].txPath = this.imgSemFoto;
            delete this.arrImagem[index].cdImagem;

            console.log(this.arrImagem[index]);

          } else {
            this.empresasService.urlService.presentAlert('Atencao!', result.message);
          }
          // this.photoService.onTrashPicture(index);
        }, (error: any) => {
          this.empresasService.urlService.presentAlert('Error!', error.message);
          this.empresasService.urlService.fecharLoding();
        }, () => {
          this.empresasService.urlService.fecharLoding();
        });
      };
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

  onTakePicture() {
    let promise = this.photoService.onTakePicture();
    promise.then((result: any) => {
      let objImagem: any = {
        cdImagem: '',
        cdProduto: '',
        isCapa: 0,
        cdPhoto: result.cdPhoto,
        txPath: result.photo
      };
      this.arrImagem.push(objImagem);
    }).catch((error: any) => {
      this.empresasService.urlService.presentAlert('Camera Error', error.message);
    });
  }

  onGaleryPicture() {
    let promise = this.photoService.onGaleryPicture();
    promise.then((result: any) => {
      let objImagem: any = {
        cdImagem: '',
        cdProduto: '',
        isCapa: 0,
        cdPhoto: result.cdPhoto,
        txPath: result.photo
      };
      this.arrImagem.push(objImagem);
    }).catch((error: any) => {
      this.empresasService.urlService.presentAlert('Galery Error', error.message);
    });

  }

  async onCapaProduto(indexPhotoCapa: any) {
    console.log('onCapaProduto');
    this.arrImagem.forEach((element: any) => {
      element.isCapa = 0;
    });
    this.arrImagem[indexPhotoCapa].isCapa = 1;
    this.cdImagemPhotoCapaAux = this.arrImagem[indexPhotoCapa].cdImagem;
    console.log(this.arrImagem);
  }


  onScan() {

    this.barcodeScanner.scan(this.barcodeService.options).then((barcodeData: any) => {
        console.log(barcodeData);
        this.produto.nuCodigoBarras = barcodeData.text;
    }, (err: any) => {
        console.log("Error occured : " + err);
    });
  }


  onVoltar() {
    this.navController.navigateBack('/empresa-tabs/produtos');
  }
}
