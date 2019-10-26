import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { CadastrarPage } from '../cadastrar/cadastrar.page';
import { ProdutosPageModule } from '../../produtos/produtos.module';
import { ModalImagensComponent } from '../../produtos/modal-imagens/modal-imagens.component';

const routes: Routes = [
  {
    path: '',
    component: CadastrarPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    ProdutosPageModule
  ],
  declarations: [CadastrarPage],
  entryComponents: [ModalImagensComponent],
  exports: [
  ]
})
export class CadastrarPageModule {}
