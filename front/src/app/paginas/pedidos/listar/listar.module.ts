import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule, NavController } from '@ionic/angular';
import { ListarPage } from './listar.page';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { BrMaskerModule } from 'br-mask';
import { ModalProdutosPageModule } from '../modal-produtos/modal-produtos.module';
import { PedidosPageModule } from '../pedidos.module';

const routes: Routes = [
  {
    path: '',
    component: ListarPage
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
  declarations: [ListarPage, ModalProdutosPage],
  entryComponents: [
    ModalProdutosPage
  ],
  exports: [
    
  ]
})
export class ListarPageModule { }
