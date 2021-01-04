import { Component, OnInit, ViewChild } from '@angular/core';
import { EmpresasService } from '../../../../empresas.service';

import { map } from 'rxjs/operators';
import { PassIdService } from '../../../../../../provider/pass-id.service';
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
  listProdutosLength: number;

  @ViewChild('sliderImage', { static: true }) sliderImage: any;

  public urlImagemProduto = this.empresasService.urlService.getUrl();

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
  ) { }

  ngOnInit() {
    if (this.passIdService.isLogin() === false) {
      this.navController.navigateRoot('login');
    } else {
      this.onListProdutos();
      /*
      if(this.empresasService.listProdutos.length === 0 ) {
      } else {
        this.listProdutos = this.empresasService.listProdutos;
        this.listProdutosLength = this.listProdutos.length;
      }
      */
    }
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }

  public onListProdutos() {
    console.log('produtos.onListProdutos')
    this.empresasService.urlService.exibirLoading('Buscando produtos...');
    const cdEmpresa = this.empresasService.params.detail.cdEmpresa;
    const url: string = this.empresasService.urlService.getUrl() + 'vitrine/list-produtos/cd-empresa/' + cdEmpresa;
    console.log(url);
    this.empresasService.http.get(url).subscribe(
      (listDados: any) => {
        this.empresasService.urlService.fecharLoding();
        listDados.forEach((obj: any) => {
          const vlProduto = obj.vlProduto;
          obj.vlProduto = {};
          obj.vlProduto.key = vlProduto;
          obj.vlProduto.value = UtilsService.getEnToBr(vlProduto);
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
        this.listProdutosLength = this.listProdutos.length;
      });
  }

  public onCadastrar() {
    this.navController.navigateRoot('empresa-tabs/produto-cadastrar');
  }

  public onAlterar(produto: any) {
    console.log(produto);
    this.empresasService.objProduto = produto;
    this.navController.navigateRoot('empresa-tabs/produto-alterar');
  }

  async onExcluir(index: number, cdEmpresa: any, cdProduto: any) {
    const alertResult = await this.empresasService.urlService.presentAlertConfirm('Deseja realmente excluir o produto?');
    alertResult.present();
    alertResult.onDidDismiss().then((data) => {

      console.log(data.data);
      if (data.data === true) {
        this.empresasService.urlService.exibirLoading('Excluindo produto...');
        const url: string = this.empresasService.urlService.getUrl() + 'produtos/empresa/' + cdEmpresa + '/produto/' + cdProduto + '/excluir';
        console.info(url);
        this.empresasService.http.delete(url).subscribe((listDados: any) => {
          if (listDados.success == true) {
            this.listProdutos.splice(index, 1);
            this.empresasService.urlService.presentAlert('Sucesso!', listDados.message);
          } else {
            this.empresasService.urlService.presentAlert('Atenção!', listDados.message);
          }
          this.empresasService.urlService.fecharLoding();
        },
          (error) => {
            console.log('error!');
            console.log(error);
            this.empresasService.urlService.presentAlert('Error!', error.message);
            this.empresasService.urlService.fecharLoding();
          });
      }
    });
  }



}
