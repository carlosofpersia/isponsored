import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { EsqueciSenhaPage } from './esqueci-senha.page';
import { BrMaskerModule } from 'br-mask';
import { IonicStorageModule } from '@ionic/storage';

const routes: Routes = [
  {
    path: '',
    component: EsqueciSenhaPage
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
    BrMaskerModule
  ],
  providers: [
  ],
  declarations: [EsqueciSenhaPage],
  exports: [
    FormsModule,
    ReactiveFormsModule]
})
export class EsqueciSenhaPageModule {}
