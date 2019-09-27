import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { ModalPatrocinadoresPageModule } from './modal-patrocinadores/modal-patrocinadores.module';
import { ModalTransfereFundosPageModule } from './modal-transfere-fundos/modal-transfere-fundos.module';

@NgModule({
  imports: [
    ModalPatrocinadoresPageModule,
    ModalTransfereFundosPageModule
  ],
  declarations: [],
  exports: [
    ModalPatrocinadoresPageModule,
    ModalTransfereFundosPageModule
  ]
})
export class CampanhasPageModule {}
