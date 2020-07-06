import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController, LoadingController, AlertController } from '@ionic/angular';
import { PhotoService } from '../../../../../provider/photo.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { UtilsService } from 'src/app/provider/utils.service';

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

  public indexSignupSlider: any = null;

  @ViewChild('signupSlider') signupSlider: any;
    
  public submitted = false;
  

  // Optional parameters to pass to the swiper instance.
  // See http://idangero.us/swiper/api/ for valid options.
  slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private empresasService: EmpresasService,
              private navController: NavController,
              public photoService: PhotoService,
              private navCtrl: NavController,
              public passIdService: PassIdService,
              public formBuilder: FormBuilder,
              private loadingController: LoadingController,
              private alertController: AlertController) {

      this.produto = this.empresasService.initProduto();
      this.registerForm = formBuilder.group(this.empresasService.validateProdutoForm);
      this.listCategorias = this.empresasService.params.listDados.categorias;
      this.listPedidoFormaCompras = this.empresasService.params.listDados.pedidoFormaCompras;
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

    if( this.photoService.arrPhoto.length == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Adicione pelo menos uma imagem.');
    }

    this.produto.vlProduto = UtilsService.getBrToEn(this.produto.vlProduto);
    this.produto.vlPromo = UtilsService.getBrToEn(this.produto.vlPromo);
    this.produto.vlFrete = UtilsService.getBrToEn(this.produto.vlFrete);

    this.onUploadPicture(event);
  }

  onUploadPicture(event: Event) {
    console.log('onUploadPicture');
    console.log(this.produto);
    let data: any = {
      cdEmpresa: this.empresasService.params.cdEmpresa,
      cdUsuario: this.passIdService.getPassId().idUsuario,
      produto: this.produto,
      arrPhotos: this.photoService.arrPhoto
    }
    const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/'+data.cdEmpresa+'/produto/novo/salvar';
    this.empresasService.http.post(url, data).subscribe((result: any) => {
      console.info(result);
      for(let i in result) {
        let cdPhoto = result[i]['cdPhoto'];
        let pathFull = result[i]['pathFull'];
        this.photoService.arrPhoto.findIndex((i: any) => {
          return (i.cdPhoto === cdPhoto) ? i.pathFull = pathFull: null;
        });
      }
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
        dataPhoto.cdEmpresa = this.empresasService.params.cdEmpresa;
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

  onVoltar() {
    this.navController.navigateRoot('/empresa-tabs/produtos');
  }
}
