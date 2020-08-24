import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SponsormePageRoutingModule } from './sponsorme-routing.module';

import { SponsormePage } from './sponsorme.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SponsormePageRoutingModule
  ],
  declarations: [SponsormePage]
})
export class SponsormePageModule {}
