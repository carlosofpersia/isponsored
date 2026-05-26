import { Geolocation } from '@ionic-native/geolocation/ngx';
import { Injectable } from '@angular/core';
import { mapCoordinate, MapCoordinate } from './map.types';

@Injectable({
  providedIn: 'root'
})
export class GoogleMapsService {

  constructor(private geoLoc: Geolocation) {}

  async getLocation() {
    return this.geoLoc.getCurrentPosition();
  }

  onCoordinatesCurrentPosition(): Promise<MapCoordinate> {
    return new Promise((resolve, reject) => {
      this.getLocation().then((res: any) => {
        resolve(mapCoordinate(res.coords.latitude, res.coords.longitude));
      }).catch(() => {
        reject('Ative sua localizacao para o sistema funcionar corretamente!');
      });
    });
  }
}
