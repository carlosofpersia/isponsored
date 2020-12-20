import { Component, OnInit, ViewChild } from '@angular/core';
import { IonSlides, NavController } from '@ionic/angular';

import { LojaService } from '../loja.service';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { UtilsService } from 'src/app/provider/utils.service';
import { FormGroup, FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-sponsorme',
  templateUrl: './sponsorme.page.html',
  styleUrls: ['./sponsorme.page.scss'],
})
export class SponsormePage implements OnInit {

  public produto: any;
  public params: any;

  public registerForm: FormGroup;
  public submitted = false;

  public urlImagemEmpresa = this.lojaService.urlService.getUrl();

  @ViewChild('sliderImage', { static: true }) sliderImage: any;
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private lojaService: LojaService
    , public formBuilder: FormBuilder
    , private navController: NavController
    , private passIdService: PassIdService) {
    this.produto = {};
    this.params = {
      carteira: {
        vlSaldo: this.lojaService.params.carteira.vlSaldo
      }
    }

    this.registerForm = new FormGroup({
      vlEntrada: new FormControl(),
      isTermoAceite: new FormControl()
    });

  }

  ngOnInit() {
    console.log('ngOnInit');
    this.produto = this.lojaService.params.pedido.formComprar[0];

    this.produto.isTermoAceite = false;
    this.produto.vlEntrada = null;

    let vlProdutoTotal: number = (this.produto.vlPromocional > 0
      ? this.produto.vlPromocional : this.produto.vlProduto) + this.produto.vlFrete;

    this.produto.vlTotal = vlProdutoTotal;
    this.produto.vlTotalBr = UtilsService.getEnToBr(vlProdutoTotal);
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }

  onClickSalvar() {
    console.log("Salvo com sucesso!");

    let form: any = this.registerForm.controls;
    if (!this.registerForm.valid) {
      return this.lojaService.urlService.presentAlert('Atencao!', 'Revise os campos preenchidos.');
    }

    let data: any = {};
    data.cdEmpresa = this.lojaService.params.empresa.cdEmpresa;
    data.cdUsuario = this.passIdService.getPassId().cdUsuario;

    data.isTermoAceite = false;
    if (form.isTermoAceite.value != null && form.isTermoAceite.value === true) {
      data.isTermoAceite = true;
    }
    if (data.isTermoAceite === false) {
      return this.lojaService.urlService.presentAlert('Atencao!', 'Necessário ler, entender e aceitar os termos do contrato.');
    }

    let vlEntradaMinimo: number = parseFloat(((this.produto.vlTotal * this.produto.vlEntradaMinima) / 100).toFixed(2));
    let vlEntrada: number = (form.vlEntrada.value != '') ? parseFloat(UtilsService.getBrToEn(form.vlEntrada.value).toString()) : 0;
    if (vlEntrada < vlEntradaMinimo) {
      this.lojaService.urlService.presentAlert('Atencao!', 'Para esse produto é necessário pagar ' + this.produto.vlEntradaMinima + '% do valor total Sponsor-ME.');
      return this.registerForm.patchValue({
        vlEntrada: UtilsService.getEnToBr(vlEntradaMinimo)
      });
    }
    data.vlEntrada = vlEntrada;

    if (vlEntrada > this.produto.vlTotal) {
      return this.lojaService.urlService.presentAlert('Atencao!', 'Sua entrada está superior ao valor do produto.');
    }

    let vlProduto: number = (this.produto.vlPromocional > 0) ? this.produto.vlPromocional : this.produto.vlProduto;
    data.vlTotalProduto = vlProduto;
    data.vlTotalFrete = this.produto.vlFrete;

    let vlSaltoCarteira: number = parseFloat((UtilsService.getBrToEn(this.params.carteira.vlSaldo)).toString());
    if (vlSaltoCarteira < vlEntrada) {
      return this.lojaService.urlService.presentAlert('Atencao!', 'Saldo insuficiente na carteira.');
    }

    data.formComprar = [];

    data.formComprar.push({
      cdProduto: this.produto.cdProduto,
      vlPromocional: this.produto.vlPromocional,
      vlProduto: this.produto.vlProduto,
      vlFrete: this.produto.vlFrete
    });

    console.log(data);

    const urlService = this.lojaService.urlService;
    const navController = this.navController;

    urlService.exibirLoading('Carregando...');

    const url: string = urlService.getUrl() + 'vitrine/gerar-sponsor-me/user/' + data.cdUsuario;
    console.log(url);

    this.lojaService.http.post(url, data).subscribe((result: any) => {
      console.log(result);
      if (result.success) {
        urlService.presentAlert('Success!', result.message);
        navController.navigateForward('/campanhas-tabs/me-salva');
      } else {
        urlService.presentAlert('Atention!', result.message);
      }
      urlService.fecharLoding();
    }, (error: any) => {
      urlService.fecharLoding();
      urlService.presentAlert('Error!', error.message);
      console.error(error);
    }, () => {
      console.error('fim!');
    });

  }

}
