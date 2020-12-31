import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { PagamentoPage } from './pagamento.page';
import { BrMaskerModule } from 'br-mask';
import { IonicStorageModule } from '@ionic/storage';

const routes: Routes = [
  {
    path: '',
    component: PagamentoPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule.withConfig({ warnOnNgModelWithFormControl: 'never' }),
    IonicModule,
    RouterModule.forChild(routes),
    IonicStorageModule.forRoot(),
    BrMaskerModule
  ],
  providers: [
  ],
  declarations: [PagamentoPage],
  exports: [
    FormsModule,
    ReactiveFormsModule]
})

export class PagamentoPageModule { }
