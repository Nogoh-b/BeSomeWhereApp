import * as maplibregl from 'maplibre-gl';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class MapboxService {
  private baseUrlGeocoding = 'https://photon.komoot.io/api/';
  private baseUrlMatrix = 'https://router.project-osrm.org/table/v1/foot';
  map: maplibregl.Map;

  markers: maplibregl.Marker[] = [];

  // Style libre basé sur les tuiles OpenStreetMap (aucun token requis)
  mapStyle: any = {
    version: 8,
    sources: {
      osm: {
        type: 'raster',
        tiles: [
          'https://a.tile.openstreetmap.org/{z}/{x}/{y}.png',
          'https://b.tile.openstreetmap.org/{z}/{x}/{y}.png',
          'https://c.tile.openstreetmap.org/{z}/{x}/{y}.png'
        ],
        tileSize: 256,
        attribution: '© OpenStreetMap contributors'
      }
    },
    layers: [{ id: 'osm', type: 'raster', source: 'osm' }]
  };

  initializeMap(container: string, center: [number, number], zoom: number) {
    this.map = new maplibregl.Map({
      container,
      style: this.mapStyle,
      center,
      zoom
    });

    this.map.addControl(new maplibregl.NavigationControl());
  }
  centerOnCoordinatesWithMarker(lngLat: [number, number], popupText: string, zoom: number = 10) {
    this.map.flyTo({ center: lngLat, zoom });
    this.addMarker(lngLat, popupText);
  }
  constructor(private http: HttpClient) { }

  searchAddress(query: string, country: string = 'TN'): Observable<any> {
    const q = (query || '').trim();
    // On évite les requêtes inutiles (autocomplétion sur 1-2 caractères)
    if (q.length < 3) {
      return of({ type: 'FeatureCollection', features: [] });
    }
    const url = `${this.baseUrlGeocoding}?lang=fr&limit=5&q=${encodeURIComponent(q)}`;
    // Photon renvoie déjà un GeoJSON ; on adapte les propriétés au format Mapbox Geocoding
    return this.http.get<any>(url).pipe(
      map(res => this.toMapboxGeocoding(res && res.features ? res.features : []))
    );
  }

  private toMapboxGeocoding(features: any[]): any {
    return {
      type: 'FeatureCollection',
      features: features.map(f => {
        const p = f.properties || {};
        const city = p.city || p.town || p.village || p.county || '';
        const context: any[] = [];
        if (p.country) {
          context.push({ id: 'country.1', short_code: (p.countrycode || '').toUpperCase(), text: p.country });
        }
        if (p.state) {
          context.push({ id: 'region.1', short_code: p.state_code || '', text: p.state });
        }
        if (city) {
          context.push({ id: 'place.1', text: city });
        }
        if (p.district || p.suburb) {
          context.push({ id: 'neighborhood.1', text: p.district || p.suburb });
        }
        if (p.postcode) {
          context.push({ id: 'postcode.1', text: p.postcode });
        }
        const label = [p.name, p.street, p.postcode, city, p.state, p.country]
          .filter(Boolean)
          .join(', ');
        return {
          id: `place.${p.osm_id || ''}`,
          type: 'Feature',
          place_type: [p.type || p.osm_key || 'place'],
          text: p.name || label,
          place_name: label,
          context,
          properties: {
            address: [p.street, p.housenumber].filter(Boolean).join(' '),
            category: p.osm_key || ''
          },
          geometry: {
            type: 'Point',
            coordinates: (f.geometry && f.geometry.coordinates) || [0, 0]
          }
        };
      })
    };
  }

  getMatrix(from: [number, number], to: [number, number][]): Observable<any> {
    const coordinates = [from, ...to].map(coord => coord.join(',')).join(';');
    const url = `${this.baseUrlMatrix}/${coordinates}?sources=0&annotations=duration`;
    return this.http.get(url);
  }

  center: [number, number] = [4.35121, 50.8551];
  circleRadius: number = 10;

  getCircleData(center: any): any {
    return {
      'type': 'FeatureCollection',
      'features': [{
        'type': 'Feature',
        'geometry': {
          'type': 'Point',
          'coordinates': [center.longitude, center.lattitude]
        }
      }]
    };
  }

  getCirclePaint(): any {
    return {
      'circle-radius': this.circleRadius,
      'circle-color': '#007cbf',
      'circle-opacity': 0.5
    };
  }

  getCenter(): [number, number] {
    return this.center;
  }


  addMarker(lngLat: [number, number], popupText: string) {
    const marker = new maplibregl.Marker()
      .setLngLat(lngLat)
      .addTo(this.map);

    this.markers.push(marker);
  }

  centerOnCoordinates(lngLat: [number, number], zoom: number = 10) {
    this.map.flyTo({ center: lngLat, zoom });
  }

  clearMarkers() {
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
  }

}
