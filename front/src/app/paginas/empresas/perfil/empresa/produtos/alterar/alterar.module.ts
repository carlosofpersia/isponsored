import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { AlterarPage } from './alterar.page';
import { IonicStorageModule } from '@ionic/storage';
import { BrMaskerModule } from 'br-mask';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

const routes: Routes = [
  {
    path: '',
    component: AlterarPage
  }
];

@NgModule({
imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule.withConfig({warnOnNgModelWithFormControl: 'never'}),
    IonicModule,
    RouterModule.forChild(routes),
    IonicStorageModule.forRoot(),
    BrMaskerModule
  ],
  declarations: [AlterarPage],
  exports: [
    FormsModule,
    ReactiveFormsModule
  ],
  providers: [
    BarcodeScanner
  ]
})
export class AlterarPageModule {}
