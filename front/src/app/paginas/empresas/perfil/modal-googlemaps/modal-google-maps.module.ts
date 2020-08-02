import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ModalGoogleMapsPage } from './modal-google-maps.page';

const routes: Routes = [
  {
    path: '',
    component: ModalGoogleMapsPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  declarations: [ModalGoogleMapsPage]
})
export class ModalGoogleMapsPageModule {}
