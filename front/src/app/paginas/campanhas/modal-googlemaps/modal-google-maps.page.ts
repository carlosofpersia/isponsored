import { Component, OnInit, Input, ElementRef, ViewChild, Inject } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { GoogleMap } from '@capacitor/google-maps';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { CampanhasService } from '../campanhas.service';
import { CapacitorMapService } from 'src/app/provider/capacitor-map.service';
import { mapCoordinate, MapCoordinate } from 'src/app/provider/map.types';

@Component({
  selector: 'app-manter-pico-modal-googlemaps',
  templateUrl: './modal-google-maps.page.html',
  styleUrls: ['./modal-google-maps.page.scss'],
})
export class ModalGoogleMapsPage implements OnInit {

  @Input() listEnderecos: string;
  @ViewChild('map') mapElement: ElementRef<HTMLElement>;

  public map: GoogleMap;
  public objPico: any;

  constructor(
    @Inject(NavParams) public navParams: NavParams,
    private geoLoc: Geolocation,
    private modalController: ModalController,
    private campanhasService: CampanhasService,
    private mapService: CapacitorMapService
  ) {
    console.log(navParams.get('listEnderecos'));
  }

  ngOnInit() {
    this.objPico = this.navParams.get('objPico');
  }

  public closeModal() {
    this.modalController.dismiss(this.campanhasService.params);
  }

  async ionViewDidEnter() {
    const element = this.mapElement.nativeElement;
    const fallback = mapCoordinate(-23.5505, -46.6333);

    this.map = await this.mapService.createMap(element, 'campanhas-google-map', fallback);

    try {
      const res: any = await this.geoLoc.getCurrentPosition();
      let coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);

      if (this.objPico?.txLatitude != null && this.objPico.txLatitude !== '') {
        coordinates = mapCoordinate(this.objPico.txLatitude, this.objPico.txLongitude);
      }

      this.campanhasService.params.pinManual = coordinates;
      await this.mapService.setCamera(this.map, coordinates);
      await this.mapService.addMarker(this.map, coordinates);

      await this.mapService.setupMapClickPin(this.map, async (pin: MapCoordinate) => {
        await this.mapService.clearMarkers(this.map);
        this.campanhasService.params.pinManual = pin;
        await this.mapService.addMarker(this.map, pin);
      });
    } catch (err) {
      console.log(err);
    }
  }

  async ionViewWillLeave() {
    if (this.map) {
      await this.mapService.destroyMap(this.map);
      this.map = null;
    }
  }

  public async onPinCurrentPosition() {
    try {
      const res: any = await this.geoLoc.getCurrentPosition();
      const coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);
      this.campanhasService.params.pinManual = coordinates;
      await this.mapService.clearMarkers(this.map);
      await this.mapService.setCamera(this.map, coordinates);
      await this.mapService.addMarker(this.map, coordinates);
    } catch (err) {
      console.log(err);
    }
  }
}
