import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { DetalhesPage } from './detalhes/detalhes.page';
import { VideosPage } from './videos/videos.page';
import { FotosPage } from './fotos/fotos.page';

import { TabsPage } from './tabs/tabs.page';
import { TabsPageModule } from './tabs/tabs.module';
import { OthersPage } from '../others/others.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children:
      [
        {
          path: 'detalhes/usuario/:cdUsuario',
          component: DetalhesPage,
          //loadChildren: './listar/listar.module#ListarPageModule'
        },
        {
          path: 'videos',
          component: VideosPage,
          //loadChildren: './vendedor/listar/listar.module#ListarPageModule'
        },
        {
          path: 'fotos',
          component: FotosPage,
          //loadChildren: './cliente/listar/listar.module#ListarPageModule'
        },
        {
          path: '',
          redirectTo: '/usuario-others',/*others foi uma correcao paleativa para um bug com acesso a tela perfil: usuario e outros perfis*/
          pathMatch: 'full'
        }
      ]
  }
  /*{ path: 'detalhes/usuario/:cdUsuario', loadChildren: './detalhes/detalhes.module#DetalhesPageModule' },
  { path: 'videos/usuario/:cdUsuario', loadChildren: './videos/videos.module#VideosPageModule' },
  { path: 'fotos/usuario/:cdUsuario', loadChildren: './fotos/fotos.module#FotosPageModule' }*/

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

export class TabsPageRoutingModule { }
