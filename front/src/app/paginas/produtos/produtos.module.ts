import { NgModule, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { ModalImagensComponent } from './modal-imagens/modal-imagens.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
  ],
  declarations: [ModalImagensComponent],
  entryComponents: [
    ModalImagensComponent
  ],
  exports: [
    
  ]
})
export class ProdutosPageModule {}
