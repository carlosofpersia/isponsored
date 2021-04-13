import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CadastrarPage } from './cadastrar.page';
import { BrMaskerModule } from 'br-mask';
import { PhotoService } from '../../../../../../provider/photo.service';

import { Storage, IonicStorageModule } from '@ionic/storage';
import { BarcodeScanner } from '@ionic-native/barcode-scanner/ngx';

const routes: Routes = [
  {
    path: '',
    component: CadastrarPage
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
  declarations: [CadastrarPage],
  providers: [
    BarcodeScanner
  ],
  exports: [
    FormsModule,
    ReactiveFormsModule
  ]
})
export class CadastrarPageModule {}
