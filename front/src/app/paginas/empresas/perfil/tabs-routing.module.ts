import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { DetalhesPage as EmpresaDetalhes } from './empresa/detalhes/detalhes.page';
import { ListarPage as Vendedores } from './vendedor/listar/listar.page';
import { ListarPage as Clientes } from './cliente/listar/listar.page';

import { TabsPage } from './tabs/tabs.page';
import { TabsPageModule } from './tabs/tabs.module';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children:
      [
        {
          path: 'detalhes',
          component: EmpresaDetalhes,
          //loadChildren: './listar/listar.module#ListarPageModule'
        },
        {
          path: 'vendedores',
          component: Vendedores,
          //loadChildren: './vendedor/listar/listar.module#ListarPageModule'
        },
        {
          path: 'clientes',
          component: Clientes,
          //loadChildren: './cliente/listar/listar.module#ListarPageModule'
        },
        {
          path: '',
          redirectTo: '/empresa-tabs/detalhes',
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
