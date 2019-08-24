import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';
import { CadastrarPageModule } from './cadastrar/cadastrar.module';
import { ListarPageModule } from './listar/listar.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CadastrarPageModule,
    ListarPageModule
  ],
  declarations: []
})
export class PedidosPageModule {}
