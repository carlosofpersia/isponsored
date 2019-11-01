import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CadastrarPage } from './cadastrar.page';
import { BrMaskerModule } from 'br-mask';
import { PhotoService } from '../../../../../provider/photo.service';

import { Crop } from '@ionic-native/crop/ngx';
import { FileTransfer } from '@ionic-native/file-transfer/ngx';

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
    IonicModule,
    RouterModule.forChild(routes),
    BrMaskerModule
  ],
  declarations: [CadastrarPage],
  providers: [
    PhotoService,
    Crop,
    FileTransfer
  ]
})
export class CadastrarPageModule {}
