import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { MeSalvaPage } from './me-salva.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';
import { BrMaskerModule } from 'br-mask';
import { CampanhasPageModule } from '../campanhas.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TabsPageRoutingModule,
    BrMaskerModule,
    CampanhasPageModule
  ],
  declarations: [MeSalvaPage],
  entryComponents: [],
  exports: []
})
export class MeSalvaPageModule { }
