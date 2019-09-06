import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetalhesPageModule } from '../detalhes/detalhes.module';
import { VideosPageModule } from '../videos/videos.module';
import { FotosPageModule } from '../fotos/fotos.module';

import { TabsPage } from './tabs.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';

@NgModule({
  imports:
    [
      IonicModule,
      CommonModule,
      FormsModule,
      DetalhesPageModule,
      VideosPageModule,
      FotosPageModule
    ],
  declarations:
    [
        TabsPage
    ]
})
export class TabsPageModule {}