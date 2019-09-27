import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { DetalhesPage } from './detalhes.page';
import { TabsPageRoutingModule } from '../../tabs-routing.module';
import { EmpresaPageModule } from '../empresa.module';

/*
const routes: Routes = [
  {
    path: '',
    component: DetalhesPage
  }
];
*/

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TabsPageRoutingModule,
    EmpresaPageModule
  ],
  declarations: [DetalhesPage],
  entryComponents: []
})
export class DetalhesPageModule { }
