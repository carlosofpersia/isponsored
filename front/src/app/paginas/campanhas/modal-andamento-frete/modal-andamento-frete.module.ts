import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ModalAndamentoFretePage } from './modal-andamento-frete.page';

const routes: Routes = [
  {
    path: '',
    component: ModalAndamentoFretePage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [ModalAndamentoFretePage],
  exports: [
  ]
})
export class ModalAndamentoFretePageModule { }
