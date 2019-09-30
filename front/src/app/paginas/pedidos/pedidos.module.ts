import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { ModalProdutosPageModule } from './modal-produtos/modal-produtos.module';

@NgModule({
  imports: [
    ModalProdutosPageModule
  ],
  declarations: [],
  exports: [
    ModalProdutosPageModule
  ],
  entryComponents: [],

})
export class PedidosPageModule { }
