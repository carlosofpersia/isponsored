import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { ListarPage } from './listar.page';
import { TabsPageRoutingModule } from '../../tabs-routing.module';

/*
const routes: Routes = [
  {
    path: '',
    component: PerfilPage
  }
];
*/

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TabsPageRoutingModule
  ],
  declarations: [ListarPage]
})
export class ListarPageModule {}
