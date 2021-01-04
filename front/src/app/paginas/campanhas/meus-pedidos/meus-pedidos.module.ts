import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule, NavController } from '@ionic/angular';
import { MeusPedidosPage } from './meus-pedidos.page';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { BrMaskerModule } from 'br-mask';
import { ModalProdutosPageModule } from '../modal-produtos/modal-produtos.module';
import { IonicStorageModule } from '@ionic/storage';
import { ModalManterPicoPage } from '../modal-manter-pico/modal-manter-pico.page';

const routes: Routes = [
  {
    path: '',
    component: MeusPedidosPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule.withConfig({ warnOnNgModelWithFormControl: 'never' }),
    IonicModule,
    IonicStorageModule.forRoot(),
    BrMaskerModule
  ],
  declarations: [MeusPedidosPage, ModalProdutosPage, ModalManterPicoPage],
  entryComponents: [
    ModalProdutosPage, ModalManterPicoPage
  ],
  exports: [

  ]
})
export class MeusPedidosPageModule { }
