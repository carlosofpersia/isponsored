import { Component } from '@angular/core';
import { EmpresasService } from '../empresas.service';
import { EnderecoService } from 'src/app/provider/endereco.service';
import { GoogleMapsService } from 'src/app/provider/google.maps.service';
import { NavController } from '@ionic/angular';
import { PassIdService } from 'src/app/provider/pass-id.service';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})
export class CadastrarPage {

  public objEmpresa: any;

  constructor(private enderecoService: EnderecoService,
              private googleMapsService: GoogleMapsService,
              private navController: NavController,
              private passIdService: PassIdService,
              private empresaService: EmpresasService) {

    this.objEmpresa = {};
    this.objEmpresa.endereco = {};
    // this.objEmpresa = this.empresaService.params.listDados.dados;
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    }
  }

  public onChangePostalCode($event: any) {
    this.empresaService.urlService.exibirLoading("Buscando Endereço...");
    let numPostalCode: string = $event.target.value;
    let enderecoPromise = this.enderecoService.onChangePostalCode(numPostalCode);
    enderecoPromise.then((objSuccess: any) => {
        return this.objEmpresa.endereco = objSuccess;
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finaliCadastrarEmpresa');
      this.empresaService.urlService.fecharLoding();
    });
  }

  public onCoordinatesCurrentPosition() {
    console.info('onCurrentPosition');
    this.empresaService.urlService.exibirLoading("Buscando Posicao...");
    let promise = this.googleMapsService.onCoordinatesCurrentPosition();
    promise.then((coordinates: any) => {
      this.objEmpresa.txCurrentPosition = coordinates;
    }).catch((objError: any) => {
      console.error(objError);
    }).finally(() => {
      console.log('finally');
      this.empresaService.urlService.fecharLoding();
    });
  }

  public onSave($event: any) {
    console.log("onSave");
    console.log($event.target.value);
  }

  public onVoltar() {
    this.navController.navigateBack('/empresas-listar');
  }

}
