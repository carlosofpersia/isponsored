import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { YoutubeVideoPlayer } from '@ionic-native/youtube-video-player/ngx';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-videos',
  templateUrl: './videos.page.html',
  styleUrls: ['./videos.page.scss'],
})
export class VideosPage implements OnInit {

  public videoId: any;

  constructor(private youtube: YoutubeVideoPlayer
    , public sanitizer: DomSanitizer) {
    console.log('VideosPage.constructor');

    // this.video_id = 'sNlSnNHsCmM';
    this.videoId = '74mUxC8NA2o';
  }

  ngOnInit() {
    console.log('VideosPage.ngOnInit');

    // this.youtube.openVideo('sNlSnNHsCmM');
  }


  ionViewDidLoad() {
    console.log('ionViewDidLoad VideoSinglePage');
  }

  updateVideoUrl(id: string) {
    // Appending an ID to a YouTube URL is safe.
    // Always make sure to construct SafeValue objects as
    // close as possible to the input data, so
    // that it's easier to check if the value is safe.
    let dangerousVideoUrl = 'https://www.youtube.com/embed/' + id + '?rel=0&showinfo=0';
    return this.sanitizer.bypassSecurityTrustResourceUrl(dangerousVideoUrl);
  }

  watch_on_youtube(videoId: string) {
    this.youtube.openVideo(videoId);
  }

  /*
  getPlaylistsForChannel(channel) {
    return this.http.get('https://www.googleapis.com/youtube/v3/playlists?key=' + this.apiKey + '&channelId=' + channel + '&part=snippet,id&maxResults=20')
    .map((res) => {
      return res.json()['items'];
    })
  }
 
  getListVideos(listId) {
    return this.http.get('https://www.googleapis.com/youtube/v3/playlistItems?key=' + this.apiKey + '&playlistId=' + listId +'&part=snippet,id&maxResults=20')
    .map((res) => {
      return res.json()['items'];
    })
  }
  */

}
