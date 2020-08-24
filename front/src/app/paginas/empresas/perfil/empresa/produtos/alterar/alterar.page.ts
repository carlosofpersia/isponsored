import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../../empresas.service';
import { PassIdService } from '../../../../../../provider/pass-id.service';
import { NavController, LoadingController, AlertController } from '@ionic/angular';
import { PhotoService } from '../../../../../../provider/photo.service';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import { UtilsService } from 'src/app/provider/utils.service';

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
  public indexSignupSlider: any = null;

  public arrCategoriasIds: string[] = [];
  private idImagemPhotoCapaAux: number = 0;

  public submitted = false;

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private empresasService: EmpresasService,
              private navController: NavController,
              public photoService: PhotoService,
              public passIdService: PassIdService,
              public formBuilder: FormBuilder) {
                
      this.produto = this.empresasService.objProduto;
      this.registerForm = formBuilder.group(this.empresasService.validateProdutoForm);
      this.listCategorias = this.empresasService.params.listDados.categorias;
      this.listPedidoFormaCompras = this.empresasService.params.listDados.pedidoFormaCompras;
      this.produto.arrCategorias.forEach((objCat:any) => {
        this.arrCategoriasIds.push(objCat.cdCategoria);
      });
    if( this.photoService.arrPhoto.length == 0 ) {
      this.photoService.arrPhoto = [];
      this.produto.arrImagem.forEach((element: any, index: number) => {
        let cdPhoto = index + 1;
        this.photoService.indexPhotoCapa = element.isCapa === true ? cdPhoto : null;
        let urlPhoto = this.empresasService.urlService.getUrl() + (element.txPath).substr(2, (element.txPath).length);
        let objPhoto: any = {};
        objPhoto.photo = urlPhoto;
        objPhoto.cdPhoto = cdPhoto;
        objPhoto.isPhotoCapa = element.isCapa ? true : false;
        objPhoto.pathFull = element.txPath;
        objPhoto.idImagem = element.idImagem;
        objPhoto.cdProduto = element.cdProduto;
        if( element.idImagem > 0 ) {
          this.idImagemPhotoCapaAux = element.idImagem;
        }
        this.photoService.arrPhoto.push(objPhoto);
      });
    }
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  onSave(event: Event) {

    this.submitted = true;
    this.produtoForm = this.registerForm.controls;

    if( !this.registerForm.valid ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    if( this.produto.cdPedidoFormaCompra == '' || this.produto.cdPedidoFormaCompra == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe o Tipo da forma da Venda.');
    }

    if( this.arrCategoriasIds.length == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Informe pelo menos uma categoria.');
    }

    if( this.produto.arrImagem.length == 0 
      && this.photoService.arrPhoto.length == 0 ) {
      return this.empresasService.urlService.presentAlert('Atencao!', 'Adicione pelo menos uma imagem.');
    }

    this.onUploadPicture();
  }

  onUploadPicture() {
    console.log('onUploadPicture');

    let arrCategorias: any[] = [];
    this.listCategorias.filter((item: any, index: number ) => {
      if( this.arrCategoriasIds.indexOf(item.cdCategoria) >= 0 ) {
        return arrCategorias[index] = item;
      }
    });

    let idImagemPhotoCapa = 0;
    let arrPhotos = this.photoService.arrPhoto.filter((element: any) => {
      if(element.idImagem != "" 
        && this.idImagemPhotoCapaAux != element.idImagem 
        && element.isPhotoCapa == true) {
        idImagemPhotoCapa = element.idImagem;
      }
      if( element.idImagem == "" ) {
        return element;
      }
    });

    let produto = this.produto;

    produto.isAtivo = this.produto.isAtivo == true ? 1 : 0;
    produto.isDestaque = this.produto.isDestaque == true ? 1 : 0;
    produto.arrCategorias = arrCategorias;
    produto.idImagemPhotoCapa = idImagemPhotoCapa;
    produto.arrImagem = arrPhotos;
    produto.vlProduto.key = UtilsService.getBrToEn(this.produto.vlProduto.value);
    produto.vlPromocional.key = UtilsService.getBrToEn(this.produto.vlPromocional.value);
    produto.vlFrete.key = UtilsService.getBrToEn(this.produto.vlFrete.value);
    let data: any = {
      cdEmpresa: this.empresasService.params.cdEmpresa,
      cdUsuario: this.passIdService.getPassId().cdUsuario,
      produto: produto
    }

    console.log(data);

    return;

/*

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
    */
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
    this.navController.navigateBack('/empresa-tabs/produtos');
  }
}
