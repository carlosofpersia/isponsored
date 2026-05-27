import { Component, Input, OnInit, ViewChild, ElementRef, Output, Injectable } from '@angular/core';
import { NavController, LoadingController, AlertController, ModalController } from '@ionic/angular';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { EmpresasService } from '../../empresas.service';
import { PhotoService } from 'src/app/provider/photo.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { OverlayEventDetail } from '@ionic/core';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { ModalGoogleMapsPage } from '../modal-googlemaps/modal-google-maps.page';
import { Event } from '@angular/router';

@Component({
  selector: 'app-alterar',
  templateUrl: './alterar.page.html',
  styleUrls: ['./alterar.page.scss'],
})
export class AlterarPage implements OnInit {

  public imgSemFoto: string = '../../assets/icon/ionic.png';

  public imageResponse: any = [];
  public objEmpresa: any;

  public cdTelefone: any;

  public empresaForm: any;
  public registerForm: FormGroup;
  public submitted = false;

  public urlImage = this.empresaService.urlService.getUrl();

  public arrImagem: any[] = [];
  private cdImagemPhotoCapaAux: number = 0;

  @ViewChild('signupSlider') signupSlider: any;
  public indexSignupSlider: any = null;

  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  get arrTelefones(): FormArray {
    return this.registerForm.get("arrTelefones") as FormArray;
  }

  get arrEnderecos(): FormArray {
    return this.registerForm.get("arrEnderecos") as FormArray;
  }

  constructor(private empresaService: EmpresasService,
    private enderecoService: EnderecoService,
    private navController: NavController,
    private modalController: ModalController,
    public photoService: PhotoService,
    private passIdService: PassIdService,
    private googleMapsService: GoogleMapsService,
    private readonly formBuilder: FormBuilder) {


    console.error(this.empresaService.params);

    this.objEmpresa = this.empresaService.params.detail;
    this.arrImagem = [];
    this.arrImagem = this.empresaService.params.imagens;
    this.arrImagem.forEach((element: any) => {
      if ((element.txPath).indexOf(this.urlImage) === -1) {
        return element.txPath = this.urlImage + element.txPath;
      }
    });
    console.log(this.arrImagem);

    // this.objEmpresa.noRazaoSocial = '@todo setando campo!';
  }

  ngOnInit() {
    console.log('ngOnInit');
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {

      let validateEmpresaForm = this.empresaService.validateEmpresaForm;
      validateEmpresaForm.arrTelefones = this.formBuilder.array([]);
      validateEmpresaForm.arrEnderecos = this.formBuilder.array([]);
      this.registerForm = this.formBuilder.group(validateEmpresaForm);

      console.log(this.empresaService.params);

      let telefones = this.empresaService.params.telefones;
      if (telefones.length > 0) {
        (telefones).forEach((data: any, index: number) => {
          this.addFormTelefones(data);
        });
      } else {
        this.addFormTelefones(null);
      }

      let enderecos = this.empresaService.params.enderecos;
      if (enderecos.length > 0) {
        (enderecos).forEach((data: any, index: number) => {
          this.addFormEnderecos(data);
        });
      } else {
        this.addFormEnderecos(null);
      }

    }
  }

  addFormTelefones(data: any) {
    console.log('addFormTelefones');
    this.arrTelefones.push(this.empresaService.createTelefoneFormGroup(data, this.formBuilder));
    console.warn(this.registerForm.getRawValue());
  }

  async onDeleteFormTelefones(index: any, objTelefone: any) {
    console.log('onDeleteFormTelefones: ' + index);
    console.log(objTelefone);

    const alertResult = await this.empresaService.urlService.presentAlertConfirm('Deseja remover o telefone?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {

      if (data.data === true) {
        let cdTelefone: number = objTelefone.controls.cdTelefone.value;
        let cdEmpresa: number = this.objEmpresa.cdEmpresa;
        let cdUsuario: number = this.passIdService.getPassId().cdUsuario;

        console.log(cdTelefone + cdEmpresa + ' - ' + cdUsuario);

        if (objTelefone != null && cdTelefone > 0) {
          this.empresaService.urlService.exibirLoading('Removendo...');
          const url: string = this.empresaService.urlService.getUrl() + 'companies/delete/empresa/' + cdEmpresa + '/telefone/' + cdTelefone;
          console.log(url);
          this.empresaService.http.delete(url).subscribe((result: any) => {
            if (result.success == true) {
              this.arrTelefones.removeAt(index);
              console.warn(this.registerForm.getRawValue());
              this.empresaService.urlService.presentAlert('Sucesso!', result.message);
            } else {
              this.empresaService.urlService.presentAlert('Error!', result.message);
            }
            this.empresaService.urlService.fecharLoding();
          }, (error: any) => {
            this.empresaService.urlService.presentAlert('Atencao!', error);
          }, () => {
            this.empresaService.urlService.fecharLoding();
          });
        } else {
          this.arrTelefones.removeAt(index);
          console.warn(this.registerForm.getRawValue());
        }
      }
    });
  }

  addFormEnderecos(data: any) {
    console.log('addFormEnderecos');
    this.arrEnderecos.push(this.empresaService.createEnderecoFormGroup(data, this.formBuilder));
    console.warn(this.registerForm.getRawValue());
  }

  async onDeleteFormEnderecos(index: any, objEndereco: any) {
    console.log('onDeleteFormEnderecos: ' + index);

    console.log(objEndereco);

    const alertResult = await this.empresaService.urlService.presentAlertConfirm('Deseja remover o endereço?');
    alertResult.present();
    alertResult.onDidDismiss().then((data: any) => {
      if (data.data === true) {
        let cdEndereco: number = objEndereco.controls.cdEndereco.value;
        let cdEmpresa: number = this.objEmpresa.cdEmpresa;
        let cdUsuario: number = this.passIdService.getPassId().cdUsuario;
        console.log(cdEndereco + cdEmpresa + ' - ' + cdUsuario);
        if (objEndereco != null && cdEndereco > 0) {

          this.empresaService.urlService.exibirLoading('Removendo...');
          const url: string = this.empresaService.urlService.getUrl() + 'companies/delete/empresa/' + cdEmpresa + '/endereco/' + cdEndereco;
          console.log(url);
          this.empresaService.http.delete(url).subscribe((result: any) => {
            if (result.success == true) {
              this.arrEnderecos.removeAt(index);
              console.warn(this.registerForm.getRawValue());
              this.empresaService.urlService.presentAlert('Sucesso!', result.message);
            } else {
              this.empresaService.urlService.presentAlert('Error!', result.message);
            }
            this.empresaService.urlService.fecharLoding();
          }, (error: any) => {
            this.empresaService.urlService.presentAlert('Atencao!', error);
          }, () => {
            this.empresaService.urlService.fecharLoding();
          });
        } else {
          this.arrEnderecos.removeAt(index);
          console.warn(this.registerForm.getRawValue());
        }
      }
    });
  }



  onSave($event: any) {
    console.log('onSave');

    console.log($event.target);

    this.submitted = true;
    let empresaForm = this.registerForm.controls;

    console.log(empresaForm);
    console.log(empresaForm.arrTelefones.value);
    console.log(empresaForm.arrEnderecos.value);

    if (!this.registerForm.valid) {
      console.log('FORM FAIL!');
      return this.empresaService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    let data: any = {};
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;
    data.empresa = {};
    data.empresa.cdEmpresa = this.objEmpresa.cdEmpresa;
    data.empresa.nuCnpjCpf = empresaForm.nuCnpjCpf.value;
    data.empresa.noRazaoSocial = empresaForm.noRazaoSocial.value;
    data.empresa.noFantasia = empresaForm.noFantasia.value;
    data.empresa.txInscricao = empresaForm.txResumo.value;
    data.empresa.dsEmailXml = empresaForm.txDescricao.value;
    data.empresa.isAtivo = empresaForm.isAtivo.value;

    data.telefones = {};
    data.telefones = empresaForm.arrTelefones.value;

    data.enderecos = {};
    data.enderecos = empresaForm.arrEnderecos.value;

    console.log(data);

    this.onUploadPicture(data);

    console.log('OK');
    // success 
    this.submitted = false;

  }

  onVoltar() {
    this.navController.navigateBack('/empresa-tabs/detalhes');
  }

  public onChangePostalCode($event: any, id: any) {
    console.log('onChangePostalCode');

    this.empresaService.urlService.exibirLoading("Buscando Endereço...");
    let numPostalCode: string = $event.target.value;
    let enderecoPromise = this.enderecoService.onChangePostalCode(numPostalCode);
    enderecoPromise.then((data: any) => {
      console.log(data);
      return this.arrEnderecos.controls[id].patchValue({
        // enderecoPostalCode: data.postalCode,
        enderecoStreet: data.street,
        enderecoNumber: data.number,
        enderecoComplement: data.complement,
        enderecoDistrict: data.district,
        enderecoCity: data.city,
        enderecoState: data.state,
        enderecoCountry: data.country
      });
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finaliCadastrarEmpresa');
      this.empresaService.urlService.fecharLoding();
    });
  }


  public async onCoordinatesCurrentPosition(id: any) {
    console.info('onCoordinatesCurrentPosition');
    this.empresaService.urlService.exibirLoading('Buscando Posicao...');
    try {
      const coordinates = await this.googleMapsService.onCoordinatesCurrentPosition();
      const pin = `${coordinates.lat}, ${coordinates.lng}`;
      if (id != null && id !== undefined) {
        this.arrEnderecos.controls[id].patchValue({ txCurrentPosition: pin });
      } else {
        this.objEmpresa.txCurrentPosition = pin;
      }
    } catch (objError: any) {
      console.error(objError);
      const message = typeof objError === 'string' ? objError : (objError?.message || 'Erro ao obter localizacao');
      this.empresaService.urlService.presentAlert('Atencao!', message);
    } finally {
      this.empresaService.urlService.fecharLoding();
    }
  }

  public onModalGoogleMaps(id: number) {
    this.presentModalGoogleMaps(id, {});
    /*
        if (this.empresaService.params &&
          this.empresaService.params &&
          this.empresaService.params.enderecos &&
          this.empresaService.params.enderecos.length > 0) {
          const objEmpresa = this.empresaService.params.objEmpresa;
          this.presentModalGoogleMaps(objEmpresa);
        } else {
          return this.empresaService.urlService.presentAlert('Atenção!', 'Problema ao acessar google maps!');
        }
    */
  }

  async presentModalGoogleMaps(id: number, objEmpresa: any) {
    const modal: HTMLIonModalElement = await this.modalController.create({
      component: ModalGoogleMapsPage,
      componentProps: {}
    });
    modal.onDidDismiss().then((detail: OverlayEventDetail) => {
      if (detail !== null) {
        console.log(detail);
        console.log('presentModalGoogleMaps. The result:', detail.data);
        console.log(this.empresaService.params.pinManual);
        return this.arrEnderecos.controls[id].patchValue({
          txCurrentPosition: this.empresaService.params.pinManual
        });
      }
    });
    return await modal.present();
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

  public onSlideChanged($event: any) {
    console.log("onSlideChanged - slide CHANGED", this.signupSlider.getActiveIndex());
    console.log($event.target.value);
    this.signupSlider.getActiveIndex().then((value: any) => {
      this.indexSignupSlider = value;
    });
  }

  onUploadPicture(data: any) {
    console.log('onUploadPicture');
    this.empresaService.urlService.exibirLoading('Salvando...');
    let objEmpresa = this.objEmpresa;
    this.photoService.arrPhoto.forEach((element: any) => {
      element.cdEmpresa = this.objEmpresa.cdEmpresa;
    });
    objEmpresa.cdImagemPhotoCapa = this.cdImagemPhotoCapaAux;
    objEmpresa.arrImagem = this.photoService.arrPhoto;
    console.log(objEmpresa);
    data.cdImagemPhotoCapa = objEmpresa.cdImagemPhotoCapa;
    data.imagens = objEmpresa.arrImagem;

    console.log(data);

    const url: string = this.empresaService.urlService.getUrl() + 'companies/update/user/' + data.cdUsuario + '/company/' + data.empresa.cdEmpresa;
    console.log(url);
    this.empresaService.http.put(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success) {
        this.arrImagem.forEach((element: any) => {
          if (element.cdPhoto != undefined) {
            element.cdImagem = result.data.imagem[element.cdPhoto];
            delete element.cdPhoto;
          }
        });
        console.warn(this.arrImagem);

        this.empresaService.urlService.fecharLoding();
        this.photoService.arrPhoto = [];
        this.empresaService.urlService.presentAlert('Success!', result.message);
        // this.navController.navigateBack('/empresas-listar');
      } else {
        this.empresaService.urlService.fecharLoding();
        this.empresaService.urlService.presentAlert('Atention!', result.message);
      }
    }, (error: any) => {
      this.empresaService.urlService.fecharLoding();
      console.error(error);
      this.empresaService.urlService.presentAlert('Error!', error.message);
    }, () => {
      console.error('fim!');
    });
  }

  onTakePicture() {
    console.log('onTakePicture');
    let promise = this.photoService.onTakePicture();
    promise.then((result: any) => {
      let objImagem: any = {
        cdImagem: '',
        cdEmpresa: this.objEmpresa.cdEmpresa,
        isCapa: 0,
        cdPhoto: result.cdPhoto,
        txPath: result.photo
      };
      this.arrImagem.push(objImagem);
    }).catch((error: any) => {
      this.empresaService.urlService.presentAlert('Camera Error', error.message);
    });
  }

  onGaleryPicture() {
    console.log('onGaleryPicture');
    let promise = this.photoService.onGaleryPicture();
    promise.then((result: any) => {
      let objImagem: any = {
        cdImagem: this.objEmpresa.cdEmpresa,
        cdEmpresa: '',
        isCapa: 0,
        cdPhoto: result.cdPhoto,
        txPath: result.photo
      };
      this.arrImagem.push(objImagem);
    }).catch((error: any) => {
      this.empresaService.urlService.presentAlert('Galery Error', error.message);
    });

  }

  async onTrashPicture(index: any, photo: any, cdEmpresa: any) {
    console.log('onTrashPicture' + index);
    console.log(photo);

    const alertResult = await this.empresaService.urlService.presentAlertConfirm('Deseja remover a imagem?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {
      if (data.data === true) {
        this.empresaService.urlService.exibirLoading('Removendo Imagem...');
        const url: string = this.empresaService.urlService.getUrl() + 'companies/delete/empresa/' + cdEmpresa + '/imagem/' + photo.cdImagem;
        console.log(url);
        this.empresaService.http.delete(url).subscribe((result: any) => {

          console.log(result);
          if (result.success == true) {

            this.empresaService.urlService.presentAlert('Sucesso!', result.message);

            this.arrImagem[index].txPath = this.imgSemFoto;
            delete this.arrImagem[index].cdImagem;

            console.log(this.arrImagem[index]);

          } else {
            this.empresaService.urlService.presentAlert('Atencao!', result.message);
          }
          // this.photoService.onTrashPicture(index);
        }, (error: any) => {
          this.empresaService.urlService.presentAlert('Error!', error.message);
          this.empresaService.urlService.fecharLoding();
        }, () => {
          this.empresaService.urlService.fecharLoding();
        });
      };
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

}
