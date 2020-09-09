import { Component, OnInit, ViewChild } from '@angular/core';
import { LojaService } from '../loja.service';
import { IonSlides } from '@ionic/angular';

@Component({
  selector: 'app-sponsorme',
  templateUrl: './sponsorme.page.html',
  styleUrls: ['./sponsorme.page.scss'],
})
export class SponsormePage implements OnInit {

  public produto: any;
  public params: any;

  public urlImagemEmpresa = this.lojaService.urlService.getUrl();

  @ViewChild('sliderImage', {static: true}) sliderImage: any;
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(private lojaService: LojaService) {
    this.produto = {};
    this.params = {
      carteira: {
        vlSaldo: this.lojaService.params.carteira.vlSaldo
      }
    }
  }

  onOpenDocument(produto: any) {
    console.warn('onOpenDocument');
    console.log(produto);
  }

  ngOnInit() {
    this.produto = this.lojaService.params.produto;
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }


  onAceitarTermo(ev: any) {
    console.log(ev.target.value);
  }

  onClickSalvar() {
    console.log("Salvo com sucesso!");
  }

}
