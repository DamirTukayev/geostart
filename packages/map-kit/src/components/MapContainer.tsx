import * as React from 'react';
import maplibregl from 'maplibre-gl';
import { Deck } from '@deck.gl/core';
import 'maplibre-gl/dist/maplibre-gl.css';

export interface MapContainerProps {
  center?: [number, number]; // [lng, lat]
  zoom?: number;
  pitch?: number;
  bearing?: number;
  layers?: any[];
  style?: string;
  onMapLoad?: (map: maplibregl.Map, deck: Deck) => void;
}

export const MapContainer: React.FC<MapContainerProps> = ({
  center = [37.6173, 55.7558], // Москва по умолчанию
  zoom = 9,
  pitch = 30,
  bearing = 0,
  layers = [],
  style = 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json', // Тёмный стиль по умолчанию
  onMapLoad,
}) => {
  const mapContainerRef = React.useRef<HTMLDivElement>(null);
  const mapRef = React.useRef<maplibregl.Map | null>(null);
  const deckRef = React.useRef<Deck | null>(null);

  React.useEffect(() => {
    if (!mapContainerRef.current) return;

    // Инициализация MapLibre
    const map = new maplibregl.Map({
      container: mapContainerRef.current,
      style: style,
      center: center,
      zoom: zoom,
      pitch: pitch,
      bearing: bearing,
      attributionControl: false,
    });

    mapRef.current = map;

    // Инициализация deck.gl поверх MapLibre
    const deck = new Deck({
      canvas: document.createElement('canvas'),
      width: '100%',
      height: '100%',
      initialViewState: {
        longitude: center[0],
        latitude: center[1],
        zoom: zoom,
        pitch: pitch,
        bearing: bearing,
      },
      controller: false, // Синхронизируется с картой MapLibre
      layers: layers,
    });

    deckRef.current = deck;

    // Синхронизация перемещения
    map.on('move', () => {
      const centerLoc = map.getCenter();
      deck.setProps({
        viewState: {
          longitude: centerLoc.lng,
          latitude: centerLoc.lat,
          zoom: map.getZoom(),
          pitch: map.getPitch(),
          bearing: map.getBearing(),
        },
      });
    });

    map.on('load', () => {
      if (onMapLoad) {
        onMapLoad(map, deck);
      }
    });

    return () => {
      map.remove();
      deck.finalize();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Синхронизация слоев deck.gl при изменении пропсов
  React.useEffect(() => {
    if (deckRef.current) {
      deckRef.current.setProps({ layers });
    }
  }, [layers]);

  return (
    <div className="relative w-full h-full min-h-[400px]">
      <div ref={mapContainerRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
};
