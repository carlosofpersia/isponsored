import { Component, Input, OnInit, ViewChild, ElementRef, Output } from '@angular/core';
import { NavController, Platform } from '@ionic/angular';

import { GoogleMaps, GoogleMap, CameraPosition, LatLng, GoogleMapsEvent, MarkerOptions, Marker, GoogleMapOptions } from '@ionic-native/google-maps/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { EventEmitter } from 'events';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
})

export class CadastrarPage {

  @ViewChild('map') mapElement: ElementRef;

  public map: GoogleMap;

  constructor(public navController: NavController,
              private googleMaps: GoogleMaps,
              private geoLoc: Geolocation,
            ) {}

  ngAfterInit()
  {

  }

  initMap() {
    const element = this.mapElement.nativeElement;
    this.map = GoogleMaps.create(element);
  }

  async getLocation() {
    return this.geoLoc.getCurrentPosition();
  }

  private moveCamera(loc: LatLng) {
    const options: CameraPosition<any> = {
      target: loc,
      zoom: 15,
      tilt: 10
    };
    this.map.moveCamera(options);
  }

  ionViewDidEnter() {
    this.initMap();
    this.map.one(GoogleMapsEvent.MAP_READY).then((data: any) => {
      this.getLocation().then(res => {
        console.log(res.coords.latitude);
        console.log(res.coords.longitude);
        const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        const position = {
          target: coordinates,
          zoom: 15
        };
        this.map.animateCamera(position);
        const markerOptions: MarkerOptions = {
          position: coordinates,
          // icon: "../../assets/images/icons8-Marker-64.png",
          title: 'Our first POI'
        };
        const marker = this.map.addMarker(markerOptions).then(( markerAux: Marker ) => {
          markerAux.on(GoogleMapsEvent.MARKER_CLICK).subscribe((e) => {
            console.log('Clicou no icon');
            console.log(JSON.stringify(e));
            // this.navController.navigateForward('home');
          });
          markerAux.on(GoogleMapsEvent.INFO_CLICK).subscribe((e) => {
            console.log('Clicou no info do icon');
            console.log(JSON.stringify(e));
          });
          markerAux.showInfoWindow();

          this.map.on(GoogleMapsEvent.MAP_CLICK).subscribe((res) => {                    
            console.log('Click Map');
            console.log(JSON.stringify(res));
            const coordinates: LatLng = new LatLng(res[0].lat, res[0].lng);
            const markerOptions: MarkerOptions = {
              position: coordinates,
              // icon: "../../assets/images/icons8-Marker-64.png",
              title: 'Our first POI'
            };
            this.map.addMarker(markerOptions)
              .then((marker: Marker) => {
                // marker.showInfoWindow();
                console.log('Map is ready!');
                marker.on(GoogleMapsEvent.MARKER_CLICK).subscribe(
                    (data) => {
                      console.log("Marker MAP");
                      console.log(data);
                      marker.setVisible(false);
                      marker.hideInfoWindow();
                    }
                );
              });
          });
        });
      }).catch(err => {
        console.log(err);
      });
      // https://www.javascripttuts.com/implementing-native-google-maps-in-an-ionic-application/
      // https://codeburst.io/native-google-maps-and-geolocation-ionic-fe635a00249d
      // https://stackoverflow.com/questions/43893599/move-camera-to-current-position-in-ionic-maps
      // https://www.techiediaries.com/ionic-geolocation-google-maps-places-api/
    });    

  }

 /*
 import 'rxjs/add/operator/map';
   ngAfterViewInit() {
     this.plt.ready().then(() => {
       this.http.get('https://oghuxxw1e6.execute-api.us-east-1.amazonaws.com/dev')
       .map(res => res.json())
       .subscribe(restaurants => this.initMap(restaurants));
     });
   }
   */



  /*
  listLojas(restaurants: any) {

    let map: GoogleMap = this.googleMaps.create(this.element.nativeElement);

    map.one(GoogleMapsEvent.MAP_READY).then((data: any) => {

      let cameraCoordinates: LatLng = new LatLng(restaurants[0].position.lat,
                                                 restaurants[0].position.lgn);

      let cameraPosition = {
        target: cameraCoordinates,
        zoom: 17
      };

      map.animateCamera(cameraPosition);

      restaurants.forEach((restaurant) => {

        let coordinates: LatLng = new LatLng(restaurant.position.lat,
                                             restaurant.position.lgn);

        let markerOptions: MarkerOptions = {
          position: coordinates,
          icon: "assets/images/icons8-Marker-64.png",
          title: restaurant.title
        };

        const marker = map.addMarker(markerOptions)
          .then((marker: Marker) => {
            marker.showInfoWindow();
          });

      });
    })


  }
  */

}
