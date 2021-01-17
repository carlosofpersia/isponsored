import { Component, OnInit, Input, ElementRef, ViewChild, Inject } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';

import { GoogleMaps, GoogleMap, CameraPosition, LatLng, GoogleMapsEvent, MarkerOptions, Marker, GoogleMapOptions } from '@ionic-native/google-maps/ngx';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { CampanhasService } from '../campanhas.service';

@Component({
  selector: 'app-manter-pico-modal-googlemaps',
  templateUrl: './modal-google-maps.page.html',
  styleUrls: ['./modal-google-maps.page.scss'],
})
export class ModalGoogleMapsPage implements OnInit {

  // Data passed in by componentProps -> parametros
  @Input() listEnderecos: string;

  @ViewChild('map') mapElement: ElementRef;
  public map: GoogleMap;

  public objPico: any;

  constructor(@Inject(NavParams) public navParams: NavParams,
    private geoLoc: Geolocation,
    private modalController: ModalController
    , private campanhasService: CampanhasService) {
    // componentProps can also be accessed at construction time using NavParams
    console.log(navParams.get('listEnderecos'));
  }

  ngOnInit() {
    console.log(this.campanhasService.params);

    this.objPico = this.navParams.get('objPico');

  }

  public onAddTelefone() {
    console.log('onAddTelefone');
  }

  public closeModal() {
    let data: any = this.campanhasService.params;
    this.modalController.dismiss(data);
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
      this.getLocation().then((res: any) => {
        console.log(res.coords.latitude);
        console.log(res.coords.longitude);


        let coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);

        if( this.objPico.txLatitude != null && this.objPico.txLatitude != '' ) {
          coordinates = new LatLng(this.objPico.txLatitude, this.objPico.txLongitude);
        }

        this.campanhasService.params.pinManual = coordinates;
        console.log('pinManual');
        console.log(this.campanhasService.params.pinManual);

        this.moveCamera(coordinates);
        const position = {
          target: coordinates,
          zoom: 15
        };
        this.map.animateCamera(position);
        const markerOptions: MarkerOptions = {
          position: coordinates,
          // icon: "../../assets/images/icons8-Marker-64.png",
          // title: 'Our first POI'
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

          this.map.on(GoogleMapsEvent.MAP_CLICK).subscribe((res: any) => {

            this.map.clear();
            console.log('Click Map');
            console.log(JSON.stringify(res));
            const coordinates: LatLng = new LatLng(res[0].lat, res[0].lng);
            this.campanhasService.params.pinManual = coordinates;
            console.log('pinManual');
            console.log(this.campanhasService.params.pinManual);
            const markerOptions: MarkerOptions = {
              position: coordinates,
              // icon: "../../assets/images/icons8-Marker-64.png",
              // title: 'Our first POI'
            };

            this.map.addMarker(markerOptions).then((marker: Marker) => {
              console.log('Map is ready!');
              /*
              marker.on(GoogleMapsEvent.MARKER_CLICK).subscribe(
                (data: any) => {
                  console.log("Marker MAP");
                  console.log(data);
                  marker.setVisible(false);
                  marker.hideInfoWindow();
                }
              );
              */
            });
          });
        });
      }).catch(err => {
        console.log(err);
      });
    });
  }

  public onPinCurrentPosition() {
    console.info('GoogleMapsService.onPinCurrentPosition');

    this.getLocation().then((res: any) => {

      this.map.clear();
      console.log(res.coords.latitude);
      console.log(res.coords.longitude);
      const coordinates: LatLng = new LatLng(res.coords.latitude, res.coords.longitude);
      this.campanhasService.params.pinManual = coordinates;
      console.log('pinManual');
      console.log(this.campanhasService.params.pinManual);
      this.moveCamera(coordinates);
      const position = {
        target: coordinates,
        zoom: 15
      };
      this.map.animateCamera(position);
      const markerOptions: MarkerOptions = {
        position: coordinates,
        // title: 'Our first POI'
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
