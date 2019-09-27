import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { ModalEnderecosPageModule } from './modal-enderecos/modal-enderecos.module';
import { ModalTelefonesPageModule } from './modal-telefones/modal-telefones.module';

@NgModule({
  imports: [
    ModalEnderecosPageModule,
    ModalTelefonesPageModule
  ],
  declarations: [],
  exports: [
    ModalEnderecosPageModule,
    ModalTelefonesPageModule
  ]
})
export class EmpresaPageModule {}
