# Plan de remplacement de Mapbox par Leaflet + OpenStreetMap

## Résumé

Remplacer toutes les dépendances et fonctionnalités Mapbox par des alternatives gratuites et open source :
- **Carte interactive** : Leaflet avec tuiles OpenStreetMap (remplace `<mgl-map>`)
- **Geocoding** : Nominatim API (remplace `searchAddress()`)
- **Matrice de distances** : OSRM API (remplace `getMatrix()`)

---

## Étape 1 : Installer Leaflet

```bash
npm install leaflet
npm install @types/leaflet --save-dev
```

**Fichier à modifier :** `package.json`

**Dépendances à SUPPRIMER plus tard (étape 6) :**
- `mapbox-gl` (ligne 39)
- `ngx-mapbox-gl` (ligne 45)
- `@mapbox/mapbox-gl-geocoder` (ligne 23)
- `@types/mapbox-gl` (ligne 29)

---

## Étape 2 : Créer un service OpenStreetMap

**Nouveau fichier :** `src/app/service/open-street-map.service.ts`

Ce service remplace `MapboxService` pour les appels HTTP (geocoding et matrix).

### Service Nominatim (Geocoding)

```typescript
// API: https://nominatim.openstreetmap.org/search
// Paramètres: ?q={query}&format=json&limit=5&accept-language=fr
// Pas de clé API nécessaire
// IMPORTANT: Rate limit = 1 requête/seconde (déjà respecté via setTimeout 1000ms)
```

### Service OSRM (Matrix/Directions)

```typescript
// API: https://router.project-osrm.org/table/v1/driving/{coordinates}
// Format coordinates: lng1,lat1;lng2,lat2;lng3,lat3...
// Pas de clé API nécessaire
```

### Helpers locaux à conserver (logique pure, pas d'appel API)

Les méthodes suivantes de `MapboxService` sont purement locales et doivent être **déplacées** dans le nouveau service :
- `getCircleData(center)` → retourne un objet FeatureCollection
- `getCirclePaint()` → retourne un objet de style de cercle
- `getCenter()` → retourne `[4.35121, 50.8551]`

---

## Étape 3 : Mettre à jour MapService

**Fichier :** `src/app/service/map/map.service.ts`

### Modifications :

1. **`search()`** (ligne ~404) :
   - Remplacer l'appel à `this.mapboxService.searchAddress()` par un appel direct à Nominatim
   - URL : `https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=5&accept-language=fr`
   - Supprimer le paramètre `in=countryCode:TUN` (Nominatim utilise `countrycodes`)

2. **`getMatrix()`** (ligne ~419) :
   - Remplacer l'appel à `this.mapboxService.getMatrix()` par un appel direct à OSRM
   - URL : `https://router.project-osrm.org/table/v1/driving/${coordinates}?sources=0&destinations=all`

3. **`transformResponse()`** (ligne ~449) :
   - Adapter pour le format de réponse Nominatim
   - Format Nominatim : `[{display_name, lat, lon, address: {country, city, ...}}]`
   - vs ancien format HERE : `{items: [{title, address, position}]}`

### Format de réponse Nominatim :

```json
[
  {
    "place_id": 123,
    "display_name": "123 Rue Example, Paris, France",
    "lat": "48.8566",
    "lon": "2.3522",
    "address": {
      "house_number": "123",
      "road": "Rue Example",
      "city": "Paris",
      "country": "France",
      "country_code": "fr",
      "postcode": "75001"
    }
  }
]
```

---

## Étape 4 : Remplacer la carte dans first-reservation-div

**Fichiers :**
- `src/app/components/first-reservation-div/first-reservation-div.component.html`
- `src/app/components/first-reservation-div/first-reservation-div.component.ts`

### HTML : Remplacer `<mgl-map>...</mgl-map>` par :

```html
<div leaflet
     [leafletOptions]="leafletOptions"
     (leafletMapReady)="onMapReady($event)"
     style="height: 100%; width: 100%;">
</div>
```

### TypeScript : Ajouter :

```typescript
import * as L from 'leaflet';

leafletOptions: L.MapOptions = {
  center: [48.8566, 2.3522] as L.LatLngTuple,
  zoom: 10,
  layers: [
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    })
  ]
};

onMapReady(map: L.Map) {
  // Logique supplémentaire si nécessaire
}
```

### Remplacer les appels à `mapboxService.getCircleData()` et `mapboxService.getCirclePaint()`

Ces méthodes sont des helpers locaux. Les déplacer dans le nouveau service `OpenStreetMapService` ou les garder dans le composant directement.

Pour dessiner un cercle avec Leaflet :
```typescript
L.circle([lat, lng], {
  radius: 1000,
  color: '#007cbf',
  fillColor: '#007cbf',
  fillOpacity: 0.5
}).addTo(map);
```

---

## Étape 5 : Remplacer les cartes dans choose-point

**Fichiers :**
- `src/app/routes/choose-point/choose-point.component.html`
- `src/app/routes/choose-point/choose-point.component.ts`

### 3 cartes Mapbox à remplacer :

1. **Première carte** (lignes 2-46) : Carte avec cercle et marqueur GeoJSON → Remplacer par Leaflet avec `L.circle()` et `L.marker()`
2. **Deuxième carte** (lignes 58-108, classe `d-none`) : Carte cachée → Supprimer ou remplacer par Leaflet caché
3. **Troisième carte** (lignes 110-166) : Carte avec marqueur et layer → Remplacer par Leaflet

### Logique à adapter :

- `this.center` passe de `[lng, lat]` (Mapbox) à `[lat, lng]` (Leaflet)
- `getMarkerData()` retournait un FeatureCollection GeoJSON → Remplacer par `L.marker([lat, lng]).addTo(map)`
- `circleData` / `circlePaint` → Remplacer par `L.circle([lat, lng], {radius, color, fillColor, fillOpacity})`

### Supprimer les imports inutiles :

- `import { MapboxService } from 'src/app/service/mapbox.service'`
- `import * as mapboxgl from 'mapbox-gl'`
- `import { LngLatLike } from 'mapbox-gl'`

### Ajouter :

- `import * as L from 'leaflet'`

---

## Étape 6 : Nettoyer les dépendances Mapbox

### Modules Angular à modifier :

1. **`src/app/app.module.ts`** (lignes 42, 71-72) :
   - Supprimer `import { NgxMapboxGLModule } from 'ngx-mapbox-gl'`
   - Supprimer `NgxMapboxGLModule.withConfig({...})` des imports

2. **`src/app/components/components.module.ts`** (lignes 54, 103-104) :
   - Supprimer l'import et la configuration de `NgxMapboxGLModule`

3. **`src/app/routes/routes.module.ts`** (lignes 15, 37-38) :
   - Supprimer l'import et la configuration de `NgxMapboxGLModule`

### package.json :

Supprimer les dépendances :
- `mapbox-gl`
- `ngx-mapbox-gl`
- `@mapbox/mapbox-gl-geocoder`
- `@types/mapbox-gl`

### Service :

- Supprimer ou archiver `src/app/service/mapbox.service.ts`
- Supprimer `src/app/service/mapbox.service.spec.ts`

---

## Étape 7 : Vérification et test

1. `ng serve` → Vérifier que le build passe sans erreur
2. Tester la recherche d'adresse → Doit retourner des résultats via Nominatim
3. Tester l'affichage de la carte dans first-reservation-div
4. Tester l'affichage de la carte dans choose-point
5. Tester le calcul de matrice (si utilisé)

---

## Notes importantes

- **Coordonnées Leaflet** : `[lat, lng]` (latitude d'abord)
- **Coordonnées Mapbox** : `[lng, lat]` (longitude d'abord)
- **Attention** à cette inversion lors de la migration
- Nominatim a un **rate limit de 1 requête/seconde** → déjà respecté par le `setTimeout(1000)` existant
- OSRM a une **limite de 10000 requêtes/jour** (gratuit)
- Les tuiles OpenStreetMap sont **gratuites sans limite** pour les usages standards
