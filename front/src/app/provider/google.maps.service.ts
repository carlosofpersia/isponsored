import { GoogleMaps, GoogleMap, CameraPosition, LatLng, GoogleMapsEvent, MarkerOptions, Marker, GoogleMapOptions } from '@ionic-native/google-maps/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';

import { Component, Input, OnInit, ViewChild, ElementRef, Output, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class GoogleMapsService {

  public mapElement: ElementRef;
  public map: GoogleMap;

  constructor(
    private googleMaps: GoogleMaps,
    private geoLoc: Geolocation) {
    this.initMap();
  }

  public initMap() {
    const element = this.mapElement;
    this.map = GoogleMaps.create(element);
  }

  async getLocation() {
    return this.geoLoc.getCurrentPosition();
  }

  public moveCamera(loc: LatLng) {
    const options: CameraPosition<any> = {
      target: loc,
      zoom: 15,
      tilt: 10
    };
    this.map.moveCamera(options);
  }

  public onCoordinatesCurrentPosition() {
    let promise = new Promise((resolve, reject) => {
      this.getLocation().then((res: any) => {
        let coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        resolve(coordinates);
      }).catch((error: any) => {
        reject("Ative sua localizacao para o sistema funcionar corretamente!");
      });
    });
    return promise;
  }

  public onPinCurrentPosition() {
    console.info('GoogleMapsService.onPinCurrentPosition');
    
      this.getLocation().then((res: any) => {

        this.map.clear();
          console.log(res.coords.latitude);
          console.log(res.coords.longitude);

          const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
          this.moveCamera(coordinates);
          const position = {
            target: coordinates,
            zoom: 15
          };
          this.map.animateCamera(position);
          const markerOptions: MarkerOptions = {
            position: coordinates,
            title: 'Our first POI'
          };
          const marker = this.map.addMarker(markerOptions).then(( markerAux: Marker ) => {
            markerAux.on(GoogleMapsEvent.MARKER_CLICK).subscribe((e) => {
              console.log('Localizacao atual');
              console.log(JSON.stringify(e));
              // this.navController.navigateForward('home');
            });
            markerAux.on(GoogleMapsEvent.INFO_CLICK).subscribe((e) => {
              console.log('Clicou no info do icon');
              console.log(JSON.stringify(e));
            });
        markerAux.showInfoWindow();
      });
    });

  }

  onPinMaps() {
    console.log('onPinMaps');
    this.map.one(GoogleMapsEvent.MAP_READY).then((data: any) => {
      this.getLocation().then(res => {
        console.log(res.coords.latitude);
        console.log(res.coords.longitude);
        const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        this.moveCamera(coordinates);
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
            
            this.map.clear();
            console.log('Click Map');
            console.log(JSON.stringify(res));
            const coordinates: LatLng = new LatLng(res[0].lat, res[0].lng);
            const markerOptions: MarkerOptions = {
              position: coordinates,
              // icon: "../../assets/images/icons8-Marker-64.png",
              title: 'Our first POI'
            };

            this.map.addMarker(markerOptions).then((marker: Marker) => {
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
    });
  }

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
