import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { LojaPage } from '../loja/loja.page';
import { CadastrarPage } from '../../pedidos/cadastrar/cadastrar.page';
import { CadastrarPageModule } from '../../pedidos/cadastrar/cadastrar.module';

const routes: Routes = [
  {
    path: '',
    component: LojaPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    
  ],
  declarations: [LojaPage],
  entryComponents: [

  ]
})
export class LojaPageModule { }
