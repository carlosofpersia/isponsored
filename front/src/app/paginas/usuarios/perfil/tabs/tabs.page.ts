import { Component, OnInit, ViewChild, Output, Input } from '@angular/core';
import { Router, RouterEvent, ActivatedRoute } from '@angular/router';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { FotosPage } from '../fotos/fotos.page';
import { EventEmitter } from 'events';
import { PassIdService } from 'src/app/provider/pass-id.service';
import { PhotoService } from 'src/app/provider/photo.service';

@Component({
  selector: 'app-tabs-usuario',
  templateUrl: './tabs.page.html',
})

export class TabsPage {

  @ViewChild('eventTabs', {}) eventTabs: any;

  public arrImagensLength: any = [];

  public selectedIndex: Number = 0;

  constructor(
    private usuariosService: UsuariosService,
    private passIdService: PassIdService,
    public photoService: PhotoService
  ) {
    console.log('TabsPage.constructor');
  }

  ngOnInit() {
    console.log('TabsPage.ngOnInit');
  }

  ionViewDidEnter() {
    console.log('TabsPage.ionViewDidEnter');
    this.arrImagensLength = this.usuariosService.params.arrImagens != null ? this.usuariosService.params.arrImagens.length : 0;
  }

  ionViewWillEnter() {
    console.log('TabsPage.ionViewWillEnter');
    // this.eventTabs.select('detalhes');
  }

  ionViewWillLeave() {
    console.log('TabsPage.ionViewWillLeave');
  }

  ionViewDidLeave() {
    console.log('TabsPage.ionViewDidLeave');
    this.arrImagensLength = 0;
  }

  ngOnDestroy() {
    console.log('TabsPage.ngOnDestroy');
    this.arrImagensLength = 0;
  }


  public tabChange(ev: any) {
    console.log('TabsPage.tabChange');
    console.log(ev);

    /*
    let cdUsuario: number = this.passIdService.getPassId().cdUsuario;
    if( ev.tab == 'fotos' && cdUsuario ==  this.usuariosService.params.cdUsuario) {
      this.photoService.isUsuarioLogin = true;
    } else {
      this.photoService.isUsuarioLogin = false;
    }
    */

    this.arrImagensLength = this.usuariosService.params.arrImagens != null ? this.usuariosService.params.arrImagens.length : 0;
  }

}
