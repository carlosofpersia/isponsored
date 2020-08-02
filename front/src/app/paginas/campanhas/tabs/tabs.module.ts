import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { TabsPage } from './tabs.page';
import { SalvaNoixPageModule } from '../salva-noix/salva-noix.module';
import { MeSalvaPageModule } from '../me-salva/me-salva.module';
import { MeusPedidosPageModule } from '../meus-pedidos/meus-pedidos.module';

const routes: Routes = [
  {
    path: '',
    component: TabsPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes),
    SalvaNoixPageModule,
    MeSalvaPageModule,
    MeusPedidosPageModule
  ],
  declarations: [TabsPage]
})
export class TabsPageModule {}
