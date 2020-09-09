import { Component, OnInit, ViewChild, Output, Input } from '@angular/core';
import { Router, RouterEvent, ActivatedRoute } from '@angular/router';
import { UsuariosService } from 'src/app/provider/usuarios.service';
import { FotosPage } from '../fotos/fotos.page';
import { EventEmitter } from 'events';
import { PassIdService } from 'src/app/provider/pass-id.service';

@Component({
  selector: 'app-tabs-usuario',
  templateUrl: './tabs.page.html',
})

export class TabsPage {

  @ViewChild('eventTabs', { static: true }) eventTabs: any;

  public selectedIndex: Number = 0;

  constructor() { }

  ngOnInit() { }

  ionViewDidEnter() { }

  ionViewWillEnter() { }

  ionViewWillLeave() { }

  ionViewDidLeave() { }

  ngOnDestroy() { }

  public tabChange(ev: any) {
    console.log('tabChange');
    console.log(ev);
  }

}
