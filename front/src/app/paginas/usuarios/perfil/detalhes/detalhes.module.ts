import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { DetalhesPage } from './detalhes.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';

const routes: Routes = [
  {
    path: '',
    component: DetalhesPage
  }
];

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    /*RouterModule.forChild(routes),*/
    TabsPageRoutingModule
  ],
  declarations: [DetalhesPage]
})
export class DetalhesPageModule {}
