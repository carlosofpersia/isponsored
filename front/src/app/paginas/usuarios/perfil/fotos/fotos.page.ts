import { Component, OnInit, ViewChild, Input, Output } from '@angular/core';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { UrlService } from 'src/app/provider/url.service';
import { IonSlides } from '@ionic/angular';
import { TabsPage } from '../tabs/tabs.page';
import { EventEmitter } from 'events';
import { PhotoService } from 'src/app/provider/photo.service';

@Component({
  selector: 'app-fotos',
  templateUrl: './fotos.page.html',
  styleUrls: ['./fotos.page.scss'],
})
export class FotosPage implements OnInit {

  public urlFull: string = this.urlService.getUrl();
  public arrImagens: [] = [];

  public isUsuarioPerfil: boolean = false;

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

/*
        const cdUsuario = parseInt(this.passIdService.getPassId().cdUsuario, 10);
        let paramCdUsuario: any = this.route.snapshot.paramMap.get('cdUsuario');
        paramCdUsuario = parseInt(paramCdUsuario, 10);
        this.isUsuarioPerfil = false;
        if (paramCdUsuario === cdUsuario) {
          this.isUsuarioPerfil = true;
        }
*/
      this.arrImagens = this.usuariosService.params.arrImagens;
    } else {
      this.arrImagens = [];
    }
  }

  slidesDidLoad(slides: IonSlides) {
    slides.startAutoplay();
  }
}
