import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { ListarPage } from './listar.page';
import { ModalProdutosPage } from '../modal-produtos/modal-produtos.page';
import { ModalAddFundosPage } from '../modal-add-fundos/modal-add-fundos.page';
import { BrMaskerModule } from 'br-mask';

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
  declarations: [ListarPage, ModalProdutosPage, ModalAddFundosPage],
  entryComponents: [
    ModalProdutosPage,
    ModalAddFundosPage
  ]

})
export class ListarPageModule { }
