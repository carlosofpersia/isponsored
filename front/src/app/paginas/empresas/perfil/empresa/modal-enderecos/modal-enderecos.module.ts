import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ModalEnderecosPage } from './modal-enderecos.page';

const routes: Routes = [
  {
    path: '',
    component: ModalEnderecosPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [ModalEnderecosPage]
})
export class ModalEnderecosPageModule {}
