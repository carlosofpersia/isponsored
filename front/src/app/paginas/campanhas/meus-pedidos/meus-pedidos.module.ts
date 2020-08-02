import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule, NavController } from '@ionic/angular';
import { MeusPedidosPage } from './meus-pedidos.page';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { BrMaskerModule } from 'br-mask';
import { ModalProdutosPageModule } from '../modal-produtos/modal-produtos.module';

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
    IonicModule,
    RouterModule.forChild(routes),
    BrMaskerModule
  ],
  declarations: [MeusPedidosPage, ModalProdutosPage],
  entryComponents: [
    ModalProdutosPage
  ],
  exports: [
    
  ]
})
export class MeusPedidosPageModule { }
