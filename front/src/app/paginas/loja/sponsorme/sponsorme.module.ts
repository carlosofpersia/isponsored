import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SponsormePageRoutingModule } from './sponsorme-routing.module';

import { SponsormePage } from './sponsorme.page';
import { BrMaskerModule } from 'br-mask';
import { Routes, RouterModule } from '@angular/router';
import { IonicStorageModule } from '@ionic/storage';

const routes: Routes = [
  {
    path: '',
    component: SponsormePage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule.withConfig({ warnOnNgModelWithFormControl: 'never' }),
    IonicModule,
    RouterModule.forChild(routes),
    IonicStorageModule.forRoot(),
    SponsormePageRoutingModule,
    BrMaskerModule
  ],
  declarations: [SponsormePage],
  exports: [
    FormsModule,
    ReactiveFormsModule
  ]
})
export class SponsormePageModule { }
