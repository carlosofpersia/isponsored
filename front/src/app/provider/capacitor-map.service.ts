import { Injectable, ElementRef } from '@angular/core';
import { Capacitor, PluginListenerHandle } from '@capacitor/core';
import { CapacitorGoogleMaps } from '@capacitor-community/capacitor-googlemaps-native';
import { environment } from '../../environments/environment';
import { MapCoordinate, MapMarkerMeta, isValidCoordinate } from './map.types';

declare const google: any;

export interface MapTapEvent {
  coordinate: MapCoordinate;
}

export interface MapMarkerTapEvent {
  id: string;
  title?: string;
  snippet?: string;
  coordinate: MapCoordinate;
  meta?: MapMarkerMeta;
}

interface MapAdapter {
  init(element: HTMLElement, center: MapCoordinate, zoom: number): Promise<void>;
  ready(): Promise<void>;
  setMapType(type: string): Promise<void>;
  setCamera(center: MapCoordinate, zoom: number, animate: boolean): Promise<void>;
  addMarker(coordinate: MapCoordinate, options: AddMarkerOptions): Promise<string>;
  removeMarker(id: string): Promise<void>;
  clear(): Promise<void>;
  close(): Promise<void>;
  enableMapClick(onTap: (event: MapTapEvent) => void | Promise<void>): Promise<void>;
  enableMarkerClick(onTap: (event: MapMarkerTapEvent) => void | Promise<void>): Promise<void>;
}

interface AddMarkerOptions {
  title?: string;
  snippet?: string;
  iconUrl?: string;
  meta?: MapMarkerMeta;
}

@Injectable({
  providedIn: 'root'
})
export class CapacitorMapService {

  private adapter: MapAdapter;
  private static webScriptLoading?: Promise<void>;

  isNative(): boolean {
    return Capacitor.isNativePlatform();
  }

  async createFromElement(
    mapView: ElementRef<HTMLElement>,
    center?: MapCoordinate,
    zoom = 15
  ): Promise<void> {
    const coord = center ?? { lat: -23.5505, lng: -46.6333 };
    this.adapter = this.isNative()
      ? new NativeMapAdapter()
      : new WebMapAdapter();
    await this.adapter.init(mapView.nativeElement, coord, zoom);
  }

  onMapReady(): Promise<void> {
    return this.adapter ? this.adapter.ready() : Promise.resolve();
  }

  async setMapType(type: 'normal' | 'hybrid' | 'satellite' | 'terrain' = 'normal'): Promise<void> {
    if (!this.adapter) return;
    await this.adapter.setMapType(type);
  }

  async setCamera(center: MapCoordinate, zoom = 15, animate = true): Promise<void> {
    if (!this.adapter) return;
    await this.adapter.setCamera(center, zoom, animate);
  }

  async addMarker(coordinate: MapCoordinate, options: AddMarkerOptions = {}): Promise<string> {
    if (!this.adapter) return '';
    return this.adapter.addMarker(coordinate, options);
  }

  async removeMarker(markerId: string): Promise<void> {
    if (!this.adapter || !markerId) return;
    await this.adapter.removeMarker(markerId);
  }

  async clear(): Promise<void> {
    if (!this.adapter) return;
    await this.adapter.clear();
  }

  async close(): Promise<void> {
    if (!this.adapter) return;
    try {
      await this.adapter.close();
    } catch (err) {
      console.warn('CapacitorMapService.close:', err);
    }
    this.adapter = null;
  }

  async enableMapClick(onTap: (event: MapTapEvent) => void | Promise<void>): Promise<void> {
    if (!this.adapter) return;
    await this.adapter.enableMapClick(onTap);
  }

  async enableMarkerClick(onTap: (event: MapMarkerTapEvent) => void | Promise<void>): Promise<void> {
    if (!this.adapter) return;
    await this.adapter.enableMarkerClick(onTap);
  }

  static loadWebScript(): Promise<void> {
    if (typeof google !== 'undefined' && google?.maps?.Map) {
      return Promise.resolve();
    }
    if (CapacitorMapService.webScriptLoading) {
      return CapacitorMapService.webScriptLoading;
    }
    CapacitorMapService.webScriptLoading = new Promise((resolve, reject) => {
      const callbackName = '__capacitorMapServiceGmapsReady__';
      (window as any)[callbackName] = () => {
        console.log('[Google Maps] callback disparado — API pronta');
        resolve();
      };
      (window as any).gm_authFailure = () => {
        console.error('[Google Maps] Auth failure — verifique a API key (mapsWebKey) e se Maps JavaScript API está habilitada no Google Cloud Console.');
        reject(new Error('Google Maps Auth failure: API key inválida ou Maps JavaScript API desabilitada'));
      };

      const existing = document.getElementById('google-maps-js-api') as HTMLScriptElement | null;
      if (existing) {
        existing.addEventListener('error', () => reject(new Error('Falha ao carregar Google Maps JS API')));
        return;
      }

      const script = document.createElement('script');
      script.id = 'google-maps-js-api';
      script.src = `https://maps.googleapis.com/maps/api/js?key=${environment.mapsWebKey}&v=weekly&callback=${callbackName}`;
      script.async = true;
      script.defer = true;
      script.onerror = (e) => {
        console.error('[Google Maps] erro ao carregar script', e);
        reject(new Error('Falha ao carregar Google Maps JS API'));
      };
      document.head.appendChild(script);
    });
    return CapacitorMapService.webScriptLoading;
  }
}

// ------------------------------------------------------------------
// Native (Android/iOS) adapter — usa @capacitor-community plugin
// ------------------------------------------------------------------
class NativeMapAdapter implements MapAdapter {
  private readonly markerMeta = new Map<string, MapMarkerMeta>();
  private readonly markerCoords = new Map<string, MapCoordinate>();
  private listenerHandles: PluginListenerHandle[] = [];
  private readyResolver?: () => void;
  private readyPromise: Promise<void>;

  constructor() {
    this.readyPromise = new Promise((resolve) => {
      this.readyResolver = resolve;
    });
  }

  async init(element: HTMLElement, center: MapCoordinate, zoom: number): Promise<void> {
    const rect = element.getBoundingClientRect();
    const onReady = CapacitorGoogleMaps.addListener('onMapReady', () => {
      this.readyResolver?.();
      onReady.remove();
    });
    await CapacitorGoogleMaps.create({
      width: Math.round(rect.width),
      height: Math.round(rect.height),
      x: Math.round(rect.x),
      y: Math.round(rect.y),
      latitude: center.lat,
      longitude: center.lng,
      zoom
    });
  }

  ready(): Promise<void> {
    return this.readyPromise;
  }

  async setMapType(type: string): Promise<void> {
    await CapacitorGoogleMaps.setMapType({ type });
  }

  async setCamera(center: MapCoordinate, zoom: number, animate: boolean): Promise<void> {
    if (!isValidCoordinate(center)) {
      console.warn('[NativeMapAdapter] setCamera ignorado, coordenada invalida:', center);
      return;
    }
    await CapacitorGoogleMaps.setCamera({
      latitude: Number(center.lat),
      longitude: Number(center.lng),
      zoom,
      animate,
      animationDuration: 300
    });
  }

  async addMarker(coordinate: MapCoordinate, options: AddMarkerOptions): Promise<string> {
    if (!isValidCoordinate(coordinate)) {
      console.warn('[NativeMapAdapter] addMarker ignorado, coordenada invalida:', coordinate);
      return '';
    }
    const result: any = await CapacitorGoogleMaps.addMarker({
      latitude: Number(coordinate.lat),
      longitude: Number(coordinate.lng),
      title: options.title,
      snippet: options.snippet,
      iconUrl: options.iconUrl
    } as any);
    const markerId: string = String(result?.marker?.id ?? result?.id ?? '');
    if (markerId && options.meta) {
      this.markerMeta.set(markerId, options.meta);
    }
    if (markerId && isValidCoordinate(coordinate)) {
      this.markerCoords.set(markerId, coordinate);
    }
    return markerId;
  }

  async removeMarker(markerId: string): Promise<void> {
    await CapacitorGoogleMaps.removeMarker({ id: markerId as any });
    this.markerMeta.delete(markerId);
    this.markerCoords.delete(markerId);
  }

  async clear(): Promise<void> {
    await CapacitorGoogleMaps.clear();
    this.markerMeta.clear();
    this.markerCoords.clear();
  }

  async close(): Promise<void> {
    for (const h of this.listenerHandles) {
      try { await h.remove(); } catch {}
    }
    this.listenerHandles = [];
    await CapacitorGoogleMaps.close();
    this.markerMeta.clear();
    this.markerCoords.clear();
  }

  async enableMapClick(onTap: (event: MapTapEvent) => void | Promise<void>): Promise<void> {
    await CapacitorGoogleMaps.setOnMapClickListener();
    const handle = CapacitorGoogleMaps.addListener('didTapAt', async (data: any) => {
      const coords = data?.result?.coordinates;
      if (!coords) return;
      await onTap({ coordinate: { lat: coords.latitude, lng: coords.longitude } });
    });
    this.listenerHandles.push(handle);
  }

  async enableMarkerClick(onTap: (event: MapMarkerTapEvent) => void | Promise<void>): Promise<void> {
    await CapacitorGoogleMaps.setOnMarkerClickListener();

    const navigateFromMarkerData = async (data: any) => {
      const id = String(data?.id ?? this.findMarkerIdByCoords(data?.result?.coordinates) ?? '');
      const coords = data?.result?.coordinates;
      await onTap({
        id,
        title: data?.title,
        snippet: data?.snippet,
        coordinate: coords
          ? { lat: coords.latitude, lng: coords.longitude }
          : this.markerCoords.get(id) ?? { lat: 0, lng: 0 },
        meta: this.markerMeta.get(id)
      });
    };

    // iOS: clique no pin abre popup; clique no popup dispara navegação
    const infoHandle = (CapacitorGoogleMaps as any).addListener(
      'didTapInfoWindowOf',
      navigateFromMarkerData
    );
    if (infoHandle) {
      this.listenerHandles.push(infoHandle);
    }

    // Android: plugin não expõe clique no popup — navega no clique do pin
    if (Capacitor.getPlatform() === 'android') {
      const androidHandle = CapacitorGoogleMaps.addListener('didTap', navigateFromMarkerData);
      this.listenerHandles.push(androidHandle);
    }
  }

  private findMarkerIdByCoords(coords: any): string | undefined {
    if (!coords) return undefined;
    const lat = Number(coords.latitude);
    const lng = Number(coords.longitude);
    for (const [id, coordinate] of this.markerCoords.entries()) {
      if (Math.abs(coordinate.lat - lat) < 0.00001 && Math.abs(coordinate.lng - lng) < 0.00001) {
        return id;
      }
    }
    return undefined;
  }
}

// ------------------------------------------------------------------
// Web adapter — usa a JS API do Google Maps (DOM puro)
// ------------------------------------------------------------------
class WebMapAdapter implements MapAdapter {
  private map: any;
  private markers = new Map<string, any>();
  private markerMeta = new Map<string, MapMarkerMeta>();
  private infoWindow: any;
  private readyResolver?: () => void;
  private readyPromise: Promise<void>;
  private nextMarkerId = 1;

  constructor() {
    this.readyPromise = new Promise((resolve) => {
      this.readyResolver = resolve;
    });
  }

  async init(element: HTMLElement, center: MapCoordinate, zoom: number): Promise<void> {
    if (!element) {
      throw new Error('Elemento do mapa não encontrado no DOM');
    }
    if (!(element instanceof Element)) {
      throw new Error('Referência do mapa não é um Element válido');
    }

    await CapacitorMapService.loadWebScript();

    if (typeof google === 'undefined' || !google?.maps) {
      throw new Error('Google Maps JS API não disponível após carregar o script');
    }

    await waitForDimensions(element);
    console.log('[Google Maps] criando mapa em elemento', element.getBoundingClientRect());

    this.map = new google.maps.Map(element, {
      center: { lat: center.lat, lng: center.lng },
      zoom,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      disableDefaultUI: false
    });
    this.infoWindow = new google.maps.InfoWindow();
    google.maps.event.addListenerOnce(this.map, 'idle', () => {
      console.log('[Google Maps] mapa idle (pronto)');
      this.readyResolver?.();
    });
  }

  ready(): Promise<void> {
    return this.readyPromise;
  }

  async setMapType(type: string): Promise<void> {
    if (!this.map) return;
    const mapping: Record<string, string> = {
      normal: 'roadmap',
      hybrid: 'hybrid',
      satellite: 'satellite',
      terrain: 'terrain'
    };
    this.map.setMapTypeId(mapping[type] || 'roadmap');
  }

  async setCamera(center: MapCoordinate, zoom: number, animate: boolean): Promise<void> {
    if (!this.map) return;
    if (!isValidCoordinate(center)) {
      console.warn('[WebMapAdapter] setCamera ignorado, coordenada invalida:', center);
      return;
    }
    const target = { lat: Number(center.lat), lng: Number(center.lng) };
    if (animate) {
      this.map.panTo(target);
    } else {
      this.map.setCenter(target);
    }
    this.map.setZoom(zoom);
  }

  async addMarker(coordinate: MapCoordinate, options: AddMarkerOptions): Promise<string> {
    if (!this.map) return '';
    if (!isValidCoordinate(coordinate)) {
      console.warn('[WebMapAdapter] addMarker ignorado, coordenada invalida:', coordinate);
      return '';
    }
    const id = String(this.nextMarkerId++);
    const marker = new google.maps.Marker({
      position: { lat: Number(coordinate.lat), lng: Number(coordinate.lng) },
      map: this.map,
      title: options.title,
      icon: options.iconUrl || undefined
    });
    (marker as any)._markerId = id;
    (marker as any)._snippet = options.snippet;
    this.markers.set(id, marker);
    if (options.meta) {
      this.markerMeta.set(id, options.meta);
    }
    return id;
  }

  async removeMarker(markerId: string): Promise<void> {
    const marker = this.markers.get(markerId);
    if (marker) {
      marker.setMap(null);
      this.markers.delete(markerId);
      this.markerMeta.delete(markerId);
    }
  }

  async clear(): Promise<void> {
    this.markers.forEach((m) => m.setMap(null));
    this.markers.clear();
    this.markerMeta.clear();
  }

  async close(): Promise<void> {
    if (this.infoWindow) {
      this.infoWindow.close();
    }
    this.markers.forEach((m) => m.setMap(null));
    this.markers.clear();
    this.markerMeta.clear();
    this.map = null;
  }

  async enableMapClick(onTap: (event: MapTapEvent) => void | Promise<void>): Promise<void> {
    if (!this.map) return;
    this.map.addListener('click', async (e: any) => {
      const lat = typeof e.latLng?.lat === 'function' ? e.latLng.lat() : e.latLng?.lat;
      const lng = typeof e.latLng?.lng === 'function' ? e.latLng.lng() : e.latLng?.lng;
      if (lat == null || lng == null) return;
      await onTap({ coordinate: { lat, lng } });
    });
  }

  async enableMarkerClick(onTap: (event: MapMarkerTapEvent) => void | Promise<void>): Promise<void> {
    this.markers.forEach((marker) => this.attachMarkerClick(marker, onTap));
    const originalSet = this.markers.set.bind(this.markers);
    this.markers.set = (id: string, m: any) => {
      this.attachMarkerClick(m, onTap);
      return originalSet(id, m);
    };
  }

  private attachMarkerClick(
    marker: any,
    onTap: (event: MapMarkerTapEvent) => void | Promise<void>
  ): void {
    if ((marker as any)._clickWired) return;
    (marker as any)._clickWired = true;
    marker.addListener('click', () => {
      const id: string = (marker as any)._markerId;
      const pos = marker.getPosition();
      const title = marker.getTitle();
      const snippet = (marker as any)._snippet;

      if (!this.infoWindow || (!title && !snippet)) {
        return;
      }

      const contentId = `bcs-iw-${id}-${Date.now()}`;
      this.infoWindow.setContent(
        `<div id="${contentId}" class="bcs-iw-content" style="min-width:140px;cursor:pointer;padding:2px 0">
          <strong>${escapeHtml(title || '')}</strong>
          ${snippet ? '<br>' + escapeHtml(snippet) : ''}
          <br><small style="color:#3880ff">Toque para abrir</small>
        </div>`
      );
      this.infoWindow.open(this.map, marker);

      google.maps.event.addListenerOnce(this.infoWindow, 'domready', () => {
        const el = document.getElementById(contentId);
        if (!el) return;
        el.addEventListener('click', () => {
          void onTap({
            id,
            title,
            snippet,
            coordinate: { lat: pos.lat(), lng: pos.lng() },
            meta: this.markerMeta.get(id)
          });
        });
      });
    });
  }
}

function escapeHtml(s: string): string {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c] as string);
}

async function waitForDimensions(element: HTMLElement, maxAttempts = 30): Promise<void> {
  for (let i = 0; i < maxAttempts; i++) {
    const rect = element.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return;
    }
    await new Promise<void>((resolve) => setTimeout(resolve, 50));
  }
  if (!element.style.height) {
    element.style.height = '60vh';
  }
  if (!element.style.width) {
    element.style.width = '100%';
  }
}
