import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../empresas.service';

import { map } from 'rxjs/operators';
import { PassIdService } from '../../../../../provider/pass-id.service';
import { NavController, IonSlides } from '@ionic/angular';

import { HttpClient, HttpParams, HttpHeaders } from '@angular/common/http';
import { UtilsService } from 'src/app/provider/utils.service';

@Component({
  selector: 'app-listar',
  templateUrl: './listar.page.html',
  styleUrls: ['./listar.page.scss'],
})
export class ListarPage implements OnInit {

  listProdutos: any;
  produtosLength: number;

  @ViewChild('sliderImage', {static: true}) sliderImage: any;

  public params: any;

  public urlImagemProduto = this.empresasService.urlService.getUrl();

  // Optional parameters to pass to the swiper instance.
  // See http://idangero.us/swiper/api/ for valid options.
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(
    private http: HttpClient,
    private empresasService: EmpresasService,
    public passIdService: PassIdService,
    private navController: NavController,
    public utilsService: UtilsService
  ) {
    console.log('constructor');
    console.log(this.empresasService);

    this.params = this.empresasService.params;
  }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.onListProdutos();
    }
  }

  slidesDidLoad(slides: IonSlides) {  
    slides.startAutoplay();
  }

  public onListProdutos() {
    console.log('onListProdutos');

    this.empresasService.urlService.exibirLoading('Buscando produtos...');
    const cdEmpresa = this.empresasService.params.cdEmpresa;
    // https://luzicity.com.br/app-sponsored/vitrine/list-produtos/cd-empresa/2
    const url: string = this.empresasService.urlService.getUrl() + 'vitrine/list-produtos/cd-empresa/' + cdEmpresa;

    console.log(url);
    this.empresasService.http.get(url).subscribe(
        (listDados: any) => {
          console.log(listDados);
          this.empresasService.urlService.fecharLoding();
          listDados.forEach((obj: any) => {
            obj.vlProduto = UtilsService.getEnToBr(obj.vlProduto);
            const vlPromocional = obj.vlPromocional;
            obj.vlPromocional = {};
            obj.vlPromocional.key = vlPromocional;
            obj.vlPromocional.value = UtilsService.getEnToBr(vlPromocional);
            const vlFrete = obj.vlFrete;
            obj.vlFrete = {}
            obj.vlFrete.key = vlFrete;
            obj.vlFrete.value = UtilsService.getEnToBr(vlFrete);
          });
          this.listProdutos = listDados;
          this.empresasService.listProdutos = this.listProdutos;
          this.produtosLength = listDados.length;
        });
  }

  public onCadastrar() {
    console.log('onCadastrar');
    console.log(this.empresasService.params);
    // this.empresasService.params = {};
    // this.empresasService.params.cdEmpresa = cdEmpresa;
    // this.empresasService.params.cdUsuario = this.passIdService.getPassId().idUsuario;
    this.navController.navigateRoot('empresa-tabs/produto-cadastrar');
  }

  public onAlterar(produto: any) {
    console.log('onAlterar.produto: ');
    console.log(produto);
    console.log(this.empresasService.params);
    // this.empresasService.params = {};
    // this.empresasService.params.cdEmpresa = cdEmpresa;
    // this.empresasService.params.cdUsuario = this.passIdService.getPassId().idUsuario;
    this.navController.navigateRoot('empresa-tabs/produto-alterar');
  }

  public onExcluir(produto: any) {

    this.empresasService.urlService.presentAlert('Atencao!', 'Deseja excluir');
  }

}
