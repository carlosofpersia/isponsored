import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetalhesPageModule as EmpresaDetalhes } from '../empresa/detalhes/detalhes.module';
import { ListarPageModule as Vendedores } from '../vendedor/listar/listar.module';
import { ListarPageModule as Clientes } from '../cliente/listar/listar.module';

import { TabsPage } from './tabs.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';

@NgModule({
  imports:
    [
      IonicModule,
      CommonModule,
      FormsModule,
      Vendedores,
      Clientes,
      EmpresaDetalhes,
      TabsPageRoutingModule
    ],
  declarations:
    [
        TabsPage
    ]
})
export class TabsPageModule {}