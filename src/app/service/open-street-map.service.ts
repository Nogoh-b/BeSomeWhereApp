import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class OpenStreetMapService {

  private nominatimBaseUrl = 'https://nominatim.openstreetmap.org/search';
  private osrmBaseUrl = 'https://router.project-osrm.org/table/v1/driving';

  // Helpers locaux (logique pure, pas d'appel API)
  center: [number, number] = [4.35121, 50.8551];
  circleRadius: number = 10;

  constructor(private http: HttpClient) { }

  /**
   * Geocoding via Nominatim (OpenStreetMap)
   * Rate limit: 1 requête/seconde (respecté via setTimeout 1000ms dans le composant)
   */
  searchAddress(query: string): Observable<any> {
    const url = `${this.nominatimBaseUrl}?q=${encodeURIComponent(query)}&format=json&limit=5&accept-language=fr`;
    console.log('Nominatim URL:', url);
    return this.http.get(url);
  }

  /**
   * Matrice de distances via OSRM
   */
  getMatrix(from: [number, number], to: [number, number][]): Observable<any> {
    // OSRM attend: lng,lat
    const coordinates = [from, ...to].map(coord => coord.join(',')).join(';');
    const url = `${this.osrmBaseUrl}/${coordinates}?sources=0&destinations=all`;
    console.log('OSRM URL:', url);
    return this.http.get(url);
  }

  /**
   * Retourne les données d'un cercle pour l'affichage
   */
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

  /**
   * Retourne le style de peinture d'un cercle
   */
  getCirclePaint(): any {
    return {
      'circle-radius': this.circleRadius,
      'circle-color': '#007cbf',
      'circle-opacity': 0.5
    };
  }

  /**
   * Retourne le centre par défaut
   */
  getCenter(): [number, number] {
    return this.center;
  }
}
