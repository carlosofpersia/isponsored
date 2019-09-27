import { NgModule, Injectable } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ModalProdutosPageModule } from './modal-produtos/modal-produtos.module';
import { ListarPage } from './listar/listar.page';
import { ListarPageModule } from './listar/listar.module';
import { ModalProdutosPage } from './modal-produtos/modal-produtos.page';

@NgModule({
  imports: [
    ModalProdutosPageModule
  ],
  declarations: [],
  exports: [
    ModalProdutosPageModule
  ]
})
export class PedidosPageModule { }
