import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule, NavParams } from '@ionic/angular';
import { ModalProdutosPage } from './modal-produtos.page';
import { ListarPage } from '../listar/listar.page';
import { ListarPageModule } from '../listar/listar.module';

const routes: Routes = [
  {
    path: '',
    component: ModalProdutosPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
  ],
  declarations:[
    ModalProdutosPage
  ],
  providers: [
    
  ]
})
export class ModalProdutosPageModule {}
