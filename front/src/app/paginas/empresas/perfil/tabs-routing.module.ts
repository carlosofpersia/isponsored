import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { DetalhesPage as EmpresaDetalhes } from './empresa/detalhes/detalhes.page';
import { ListarPage as ProdutosList } from './produtos/listar/listar.page';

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
          // loadChildren: './listar/listar.module#ListarPageModule'
        },
        {
          path: 'produtos',
          component: ProdutosList,
          // loadChildren: './vendedor/listar/listar.module#ListarPageModule'
        },
        {
          path: '',
          redirectTo: '/empresa-tabs/detalhes',
          pathMatch: 'full'
        }
      ]
  },
  {
    path: 'produto-alterar',
    loadChildren: () => import('./produtos/alterar/alterar.module').then(m => m.AlterarPageModule)
  },
  {
    path: 'produto-cadastrar',
    loadChildren: () => import('./produtos/cadastrar/cadastrar.module').then(m => m.CadastrarPageModule)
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
