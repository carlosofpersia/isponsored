import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../../empresas.service';
import { PassIdService } from '../../../../../../provider/pass-id.service';
import { NavController, LoadingController, AlertController } from '@ionic/angular';
import { PhotoService } from '../../../../../../provider/photo.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { UtilsService } from 'src/app/provider/utils.service';
import { BarcodeService } from 'src/app/provider/barcode.service';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage implements OnInit {

  public imgSemFoto: string = '../../assets/icon/ionic.png';

  public imageResponse: any = [];

  public produto: any;
  public produtoForm: any;
  public registerForm: FormGroup;

  public listCategorias: any;
  public listPedidoFormaCompras: any;
  public listTipoProduto: any;

  public indexSignupSlider: any = null;

  @ViewChild('signupSlider') signupSlider: any;
    
  public submitted = false;
  
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor( public barcodeService: BarcodeService,
              public barcodeScanner: BarcodeScanner,
              private empresasService: EmpresasService,
              private navController: NavController,
              public photoService: PhotoService,
              private navCtrl: NavController,
              public passIdService: PassIdService,
              public formBuilder: FormBuilder,
              private loadingController: LoadingController,
              private alertController: AlertController) {

      this.produto = this.empresasService.initProduto();
      this.photoService.arrPhoto = [];
      this.registerForm = formBuilder.group(this.empresasService.validateProdutoForm);
      this.listCategorias = this.empresasService.params.categorias;
      this.listPedidoFormaCompras = this.empresasService.params.pedidoFormaCompras;
      this.listTipoProduto = this.empresasService.params.tipoProduto;
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  onSave(event: Event) {
    console.log('onSave');

    this.submitted = true;
    this.produtoForm = this.registerForm.controls;

    if( !this.registerForm.valid ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    if( this.produto.cdPedidoFormaCompra == '' || this.produto.cdPedidoFormaCompra == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe o Tipo da forma da Venda.');
    }

    if( this.produto.arrCategorias.length == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe pelo menos uma categoria.');
    }

    if( this.produto.cdTipoProduto ==  '' || this.produto.cdTipoProduto == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe pelo menos uma tipo de produto.');
    }

    if( this.photoService.arrPhoto.length == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Adicione pelo menos uma imagem.');
    }

    this.onUploadPicture(event);
  }

  onUploadPicture(event: Event) {
    console.log('onUploadPicture');
    console.log(this.produto);

    this.produto.vlProduto = UtilsService.getBrToEn(this.produto.vlProduto);
    this.produto.vlPromocional = UtilsService.getBrToEn(this.produto.vlPromocional);
    this.produto.vlFrete = UtilsService.getBrToEn(this.produto.vlFrete);
    this.produto.vlEntradaMinima = this.produto.vlEntradaMinima;

    let data: any = {
      cdEmpresa: this.empresasService.params.detail.cdEmpresa,
      cdUsuario: this.passIdService.getPassId().cdUsuario,
      produto: this.produto,
      arrPhotos: this.photoService.arrPhoto
    }
    const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/'+data.cdEmpresa+'/produto/novo/salvar';
    this.empresasService.http.post(url, data).subscribe((result: any) => {
      console.info(result);
      /*
      for(let i in result) {
        let cdPhoto = result[i]['cdPhoto'];
        let pathFull = result[i]['pathFull'];
        this.photoService.arrPhoto.findIndex((i: any) => {
          return (i.cdPhoto === cdPhoto) ? i.pathFull = pathFull: null;
        });
      }
      */

      this.photoService.arrPhoto = [];
      this.submitted = false;
      this.produtoForm = null;
      return this.navController.navigateRoot('/empresa-tabs/produtos');
    },
      (error) => {
        console.error(error);
        this.empresasService.urlService.presentAlert('Error!', error);
    }, () => {
      console.error('fim!');
    });
  }

  async onTrashPicture(index: any) {
    const alertResult = await this.empresasService.urlService.presentAlertConfirm('Deseja remover a imagem?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        let dataPhoto: any = {};
        dataPhoto.pathFull = this.photoService.arrPhoto[index].pathFull;
        dataPhoto.cdEmpresa = this.empresasService.params.detail.cdEmpresa;
        this.empresasService.urlService.exibirLoading('Removendo Imagem...');
        const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/'+dataPhoto.cdEmpresa+'/produto/imagem/excluir';
        this.empresasService.http.post(url, dataPhoto).subscribe((result: any) => {
          this.photoService.onTrashPicture(index);
        }, (error) => {
            this.empresasService.urlService.presentAlert('Atencao!', error);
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
