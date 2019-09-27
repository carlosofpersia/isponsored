import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ModalPatrocinadoresPage } from './modal-patrocinadores.page';

const routes: Routes = [
  {
    path: '',
    component: ModalPatrocinadoresPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [ModalPatrocinadoresPage],
  exports: [
  ]
})
export class ModalPatrocinadoresPageModule { }
