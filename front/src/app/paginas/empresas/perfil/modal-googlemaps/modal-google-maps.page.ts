import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

import { GoogleMaps, GoogleMap, CameraPosition, LatLng, GoogleMapsEvent, MarkerOptions, Marker, GoogleMapOptions } from '@ionic-native/google-maps/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { EmpresasService } from '../../empresas.service';

@Component({
  selector: 'app-modal-googlemaps',
  templateUrl: './modal-google-maps.page.html',
  styleUrls: ['./modal-google-maps.page.scss'],
})
export class ModalGoogleMapsPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listEnderecos: string;



  @ViewChild('map') mapElement: ElementRef;
  public map: GoogleMap;


  public objEmpresa: any;

  constructor(private navParams: NavParams,
    private geoLoc: Geolocation,
    private modalCtrl: ModalController
    , private empresasService: EmpresasService) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listEnderecos'));
  }

  ngOnInit() {
  }

  public onAddTelefone() {
    console.log('onAddTelefone');
  }

  public closeModal() {
    this.modalCtrl.dismiss();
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

    console.log('onPinMaps');
    this.initMap();
    this.map.one(GoogleMapsEvent.MAP_READY).then((data: any) => {
      this.getLocation().then(res => {
        console.log(res.coords.latitude);
        console.log(res.coords.longitude);
        const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        this.empresasService.params.pinManual = coordinates;
        console.log('pinManual');
        console.log(this.empresasService.params.pinManual);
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
        const marker = this.map.addMarker(markerOptions).then((markerAux: Marker) => {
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
            this.empresasService.params.pinManual = coordinates;
            console.log('pinManual');
            console.log(this.empresasService.params.pinManual);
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

  public onCoordinatesCurrentPosition() {
    let promise = new Promise((resolve, reject) => {
      this.getLocation().then((res: any) => {
        let coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
        resolve(coordinates);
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
      this.empresasService.params.pinManual = coordinates;
      console.log('pinManual');
      console.log(this.empresasService.params.pinManual);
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
      const marker = this.map.addMarker(markerOptions).then((markerAux: Marker) => {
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
}
