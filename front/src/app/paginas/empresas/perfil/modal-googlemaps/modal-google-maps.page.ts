import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { GoogleMap } from '@capacitor/google-maps';
import { Geolocation } from '@ionic-native/geolocation/ngx';
import { EmpresasService } from '../../empresas.service';
import { CapacitorMapService } from 'src/app/provider/capacitor-map.service';
import { mapCoordinate, MapCoordinate } from 'src/app/provider/map.types';

@Component({
  selector: 'app-modal-googlemaps',
  templateUrl: './modal-google-maps.page.html',
  styleUrls: ['./modal-google-maps.page.scss'],
})
export class ModalGoogleMapsPage implements OnInit {

  @Input() listEnderecos: string;
  @ViewChild('map') mapElement: ElementRef<HTMLElement>;

  public map: GoogleMap;
  public objEmpresa: any;

  constructor(
    private navParams: NavParams,
    private geoLoc: Geolocation,
    private modalCtrl: ModalController,
    private empresasService: EmpresasService,
    private mapService: CapacitorMapService
  ) {
    console.log(navParams.get('listEnderecos'));
  }

  ngOnInit() {}

  public closeModal() {
    this.modalCtrl.dismiss(this.empresasService.params);
  }

  async ionViewDidEnter() {
    const element = this.mapElement.nativeElement;
    const fallback = mapCoordinate(-23.5505, -46.6333);

    this.map = await this.mapService.createMap(element, 'empresas-google-map', fallback);

    try {
      const res: any = await this.geoLoc.getCurrentPosition();
      const coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);

      this.empresasService.params.pinManual = coordinates;
      await this.mapService.setCamera(this.map, coordinates);
      await this.mapService.addMarker(this.map, coordinates);

      await this.mapService.setupMapClickPin(this.map, async (pin: MapCoordinate) => {
        await this.mapService.clearMarkers(this.map);
        this.empresasService.params.pinManual = pin;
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
      this.empresasService.params.pinManual = coordinates;
      await this.mapService.clearMarkers(this.map);
      await this.mapService.setCamera(this.map, coordinates);
      await this.mapService.addMarker(this.map, coordinates);
    } catch (err) {
      console.log(err);
    }
  }
}
