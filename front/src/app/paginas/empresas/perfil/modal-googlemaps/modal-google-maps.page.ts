import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { NavParams, ModalController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
import { EmpresasService } from '../../empresas.service';
import { CapacitorMapService } from 'src/app/provider/capacitor-map.service';
import { mapCoordinate } from 'src/app/provider/map.types';

@Component({
  selector: 'app-modal-googlemaps',
  templateUrl: './modal-google-maps.page.html',
  styleUrls: ['./modal-google-maps.page.scss'],
})
export class ModalGoogleMapsPage implements OnInit {

  @Input() listEnderecos: string;
  @ViewChild('map') mapElement: ElementRef<HTMLElement>;

  public objEmpresa: any;

  constructor(
    private navParams: NavParams,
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
    const fallback = mapCoordinate(-23.5505, -46.6333);
    await this.mapService.createFromElement(this.mapElement, fallback, 12);
    await this.mapService.onMapReady();
    await this.mapService.setMapType('normal');

    try {
      const res = await this.getLocation();
      const coordinates = mapCoordinate(res.coords.latitude, res.coords.longitude);

      this.empresasService.params.pinManual = coordinates;
      await this.mapService.setCamera(coordinates, 15);
      await this.mapService.addMarker(coordinates, { title: 'PIN' });

      await this.mapService.enableMapClick(async (event) => {
        await this.mapService.clear();
        this.empresasService.params.pinManual = event.coordinate;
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
      this.empresasService.params.pinManual = coordinates;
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
