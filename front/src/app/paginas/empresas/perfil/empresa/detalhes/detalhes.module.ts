import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { DetalhesPage } from './detalhes.page';
import { TabsPageRoutingModule } from '../../tabs-routing.module';
import { ModalTelefonesPage } from '../modal-telefones/modal-telefones.page';
import { ModalEnderecosPage } from '../modal-enderecos/modal-enderecos.page';

/*
const routes: Routes = [
  {
    path: '',
    component: DetalhesPage
  }
];
*/

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TabsPageRoutingModule
  ],
  declarations: [DetalhesPage, ModalTelefonesPage, ModalEnderecosPage],
  entryComponents: [
    ModalTelefonesPage,
    ModalEnderecosPage
  ]
})
export class DetalhesPageModule { }
