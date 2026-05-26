import { Injectable } from '@angular/core';
import { Capacitor } from '@capacitor/core';
import { GoogleMap } from '@capacitor/google-maps';
import { MapCoordinate, MapMarkerMeta } from './map.types';

const GOOGLE_MAPS_API_KEYS = {
  android: 'AIzaSyCNagjEcJmmHrbOw2c2A9POW6PK7ssC7zM',
  ios: 'AIzaSyCNagjEcJmmHrbOw2c2A9POW6PK7ssC7zM',
  web: 'AIzaSyBV4FTdZCAUe9Q6qwZNidn_Z4hWEbO0uF4'
};

@Injectable({
  providedIn: 'root'
})
export class CapacitorMapService {
  private markerIdsByMap = new WeakMap<GoogleMap, string[]>();
  private markerMetaByMap = new WeakMap<GoogleMap, Map<string, MapMarkerMeta>>();

  getApiKey(): string {
    const platform = Capacitor.getPlatform();
    if (platform === 'android') {
      return GOOGLE_MAPS_API_KEYS.android;
    }
    if (platform === 'ios') {
      return GOOGLE_MAPS_API_KEYS.ios;
    }
    return GOOGLE_MAPS_API_KEYS.web;
  }

  async createMap(element: HTMLElement, mapId: string, center: MapCoordinate, zoom = 15): Promise<GoogleMap> {
    const map = await GoogleMap.create({
      id: mapId,
      element,
      apiKey: this.getApiKey(),
      config: {
        center,
        zoom
      }
    });
    this.markerIdsByMap.set(map, []);
    this.markerMetaByMap.set(map, new Map());
    return map;
  }

  async setCamera(map: GoogleMap, center: MapCoordinate, zoom = 15): Promise<void> {
    await map.setCamera({
      coordinate: center,
      zoom,
      animate: true
    });
  }

  async clearMarkers(map: GoogleMap): Promise<void> {
    const ids = this.markerIdsByMap.get(map) || [];
    if (ids.length) {
      await map.removeMarkers(ids);
    }
    this.markerIdsByMap.set(map, []);
    this.markerMetaByMap.set(map, new Map());
  }

  async addMarker(
    map: GoogleMap,
    coordinate: MapCoordinate,
    options?: {
      title?: string;
      snippet?: string;
      iconUrl?: string;
      meta?: MapMarkerMeta;
    }
  ): Promise<string> {
    const id = await map.addMarker({
      coordinate,
      title: options?.title,
      snippet: options?.snippet,
      iconUrl: options?.iconUrl
    });
    const ids = this.markerIdsByMap.get(map) || [];
    ids.push(id);
    this.markerIdsByMap.set(map, ids);
    if (options?.meta) {
      const metaMap = this.markerMetaByMap.get(map) || new Map();
      metaMap.set(id, options.meta);
      this.markerMetaByMap.set(map, metaMap);
    }
    return id;
  }

  getMarkerMeta(map: GoogleMap, markerId: string): MapMarkerMeta | undefined {
    return this.markerMetaByMap.get(map)?.get(markerId);
  }

  async setupMapClickPin(map: GoogleMap, onPin: (coord: MapCoordinate) => void | Promise<void>): Promise<void> {
    await map.setOnMapClickListener(async (event) => {
      await onPin({ lat: event.latitude, lng: event.longitude });
    });
  }

  async setupInfoWindowClick(
    map: GoogleMap,
    onClick: (markerId: string, meta: MapMarkerMeta | undefined) => void
  ): Promise<void> {
    await map.setOnInfoWindowClickListener((event) => {
      onClick(event.markerId, this.getMarkerMeta(map, event.markerId));
    });
  }

  async destroyMap(map: GoogleMap): Promise<void> {
    await map.destroy();
  }
}
