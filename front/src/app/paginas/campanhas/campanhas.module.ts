import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { ModalPatrocinadoresPageModule } from './modal-patrocinadores/modal-patrocinadores.module';
import { ModalTransfereFundosPageModule } from './modal-transfere-fundos/modal-transfere-fundos.module';
import { ModalAndamentoFretePageModule } from './modal-andamento-frete/modal-andamento-frete.module';

@NgModule({
  imports: [
    ModalPatrocinadoresPageModule,
    ModalTransfereFundosPageModule,
    ModalAndamentoFretePageModule
  ],
  declarations: [],
  exports: [
    ModalPatrocinadoresPageModule,
    ModalTransfereFundosPageModule,
    ModalAndamentoFretePageModule
  ]
})
export class CampanhasPageModule {}
