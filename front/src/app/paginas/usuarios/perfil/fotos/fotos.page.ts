import { Component, OnInit, ViewChild, Input, Output } from '@angular/core';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { UrlService } from 'src/app/provider/url.service';
import { IonSlides } from '@ionic/angular';
import { TabsPage } from '../tabs/tabs.page';
import { EventEmitter } from 'events';

@Component({
  selector: 'app-fotos',
  templateUrl: './fotos.page.html',
  styleUrls: ['./fotos.page.scss'],
})
export class FotosPage implements OnInit {

  public urlFull: string = this.urlService.getUrl();
  public arrImagens: [] = [];

  @ViewChild('sliderImage', {static: true}) sliderImage: any;
  public slideOpts = {
    initialSlide: 1,
    speed: 400
  };

  constructor(public usuariosService: UsuariosService,
    public urlService: UrlService
  ) {
    console.log('FotosPage.constructor');

  }

  ngOnInit() {
    console.log('FotosPage.ngOnInit');

    if (this.usuariosService.params
      && this.usuariosService.params.arrImagens
      && (this.usuariosService.params.arrImagens).length > 0) {
      this.arrImagens = this.usuariosService.params.arrImagens;
    } else {
      this.arrImagens = [];
    }
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }
}
