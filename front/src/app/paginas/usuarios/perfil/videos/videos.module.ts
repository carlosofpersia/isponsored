import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Routes, RouterModule } from '@angular/router';

import { IonicModule } from '@ionic/angular';

import { VideosPage } from './videos.page';
import { TabsPageRoutingModule } from '../tabs-routing.module';
import { YoutubeVideoPlayer } from '@ionic-native/youtube-video-player/ngx';

/*
const routes: Routes = [
  {
    path: '',
    component: VideosPage
  }
];
*/

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    /*RouterModule.forChild(routes),*/
    TabsPageRoutingModule
  ],
  declarations: [VideosPage],
  providers: [
    YoutubeVideoPlayer
  ]
})
export class VideosPageModule {}
