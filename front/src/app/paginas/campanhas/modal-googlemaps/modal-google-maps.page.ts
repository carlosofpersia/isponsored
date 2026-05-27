import { Component, OnInit, Input, ElementRef, ViewChild, Inject } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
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

  public objPico: any;

  constructor(
    @Inject(NavParams) public navParams: NavParams,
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
    const fallback = mapCoordinate(-23.5505, -46.6333);
    await this.mapService.createFromElement(this.mapElement, fallback, 12);
    await this.mapService.onMapReady();
    await this.mapService.setMapType('normal');

    try {
      const res = await this.getLocation();
      let coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);

      if (this.objPico?.txLatitude != null && this.objPico.txLatitude !== '') {
        coordinates = mapCoordinate(this.objPico.txLatitude, this.objPico.txLongitude);
      }

      this.campanhasService.params.pinManual = coordinates;
      await this.mapService.setCamera(coordinates, 15);
      await this.mapService.addMarker(coordinates, { title: 'PIN' });

      await this.mapService.enableMapClick(async (event) => {
        await this.mapService.clear();
        this.campanhasService.params.pinManual = event.coordinate;
        await this.mapService.addMarker(event.coordinate, { title: 'PIN' });
      });
    } catch (err) {
      console.log(err);
    }
  }

  async ionViewWillLeave() {
    await this.mapService.close();
  }

  public async onPinCurrentPosition() {
    try {
      const res = await this.getLocation();
      const coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);
      this.campanhasService.params.pinManual = coordinates;
      await this.mapService.clear();
      await this.mapService.setCamera(coordinates, 15);
      await this.mapService.addMarker(coordinates, { title: 'PIN' });
    } catch (err) {
      console.log(err);
    }
  }

  private async getLocation() {
    try {
      await Geolocation.requestPermissions();
    } catch (err) {
      console.warn('Geolocation.requestPermissions:', err);
    }
    return Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 10000 });
  }
}
