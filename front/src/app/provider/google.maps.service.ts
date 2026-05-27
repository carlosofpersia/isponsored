import { Injectable } from '@angular/core';
import { Geolocation, Position } from '@capacitor/geolocation';
import { mapCoordinate, MapCoordinate } from './map.types';

@Injectable({
  providedIn: 'root'
})
export class GoogleMapsService {

  async getLocation(): Promise<Position> {
    try {
      await Geolocation.requestPermissions();
    } catch (err) {
      console.warn('Geolocation.requestPermissions:', err);
    }
    return Geolocation.getCurrentPosition({
      enableHighAccuracy: true,
      timeout: 10000
    });
  }

  onCoordinatesCurrentPosition(): Promise<MapCoordinate> {
    return new Promise((resolve, reject) => {
      this.getLocation().then((res) => {
        resolve(mapCoordinate(res.coords.latitude, res.coords.longitude));
      }).catch(() => {
        reject('Ative sua localizacao para o sistema funcionar corretamente!');
      });
    });
  }
}
