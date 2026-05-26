export interface MapCoordinate {
  lat: number;
  lng: number;
}

export function mapCoordinate(lat: number, lng: number): MapCoordinate {
  return { lat, lng };
}

export interface MapMarkerMeta {
  cdPico?: number;
  cdPicoTipo?: number;
  title?: string;
  snippet?: string;
}
