export interface MapCoordinate {
  lat: number;
  lng: number;
}

export function mapCoordinate(lat: number | string | null | undefined, lng: number | string | null | undefined): MapCoordinate {
  const latNum = Number(lat);
  const lngNum = Number(lng);
  if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) {
    throw new Error(`Coordenada invalida: lat=${lat}, lng=${lng}`);
  }
  return { lat: latNum, lng: lngNum };
}

export function isValidCoordinate(value: any): value is MapCoordinate {
  return !!value
    && Number.isFinite(Number(value.lat))
    && Number.isFinite(Number(value.lng));
}

export interface MapMarkerMeta {
  cdPico?: number;
  cdPicoTipo?: number;
  title?: string;
  snippet?: string;
}
