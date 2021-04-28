import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { TabsPage } from './tabs/tabs.page';
import { TabsPageModule } from './tabs/tabs.module';
import { SalvaNoixPage } from './salva-noix/salva-noix.page';
import { MeSalvaPage } from './me-salva/me-salva.page';
import { MeusPedidosPage } from './meus-pedidos/meus-pedidos.page';
import { SalvaNoixPageModule } from './salva-noix/salva-noix.module';
import { MeSalvaPageModule } from './me-salva/me-salva.module';
import { BrMaskerModule } from 'br-mask';
import { MeusPedidosPageModule } from './meus-pedidos/meus-pedidos.module';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children:
      [
        {
          path: 'me-salva',
          component: MeSalvaPage,
          //loadChildren: './listar/listar.module#ListarPageModule'
        },
        {
          path: 'salva-noix',
          component: SalvaNoixPage,
          //loadChildren: './cliente/listar/listar.module#ListarPageModule'
        },
        {
          path: 'meus-pedidos',
          component: MeusPedidosPage,
          //loadChildren: './cliente/listar/listar.module#ListarPageModule'
        },
        {
          path: '',
          redirectTo: 'meus-pedidos',
          pathMatch: 'full'
        }
      ]
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild(routes)
  ],
  exports:
    [
      RouterModule
    ]
})

export class TabsPageRoutingModule {}
