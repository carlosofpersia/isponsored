import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { FotosPage } from './fotos.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';

const routes: Routes = [
  {
    path: '',
    component: FotosPage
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
  declarations: [FotosPage]
})
export class FotosPageModule {}
