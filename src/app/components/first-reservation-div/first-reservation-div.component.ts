import * as L from 'leaflet';
import { MapService } from 'src/app/service/map/map.service';
import { UserService } from 'src/app/service/user/user.service';
import { Component, OnInit, Input, HostListener, ElementRef, ViewChild, AfterViewInit } from '@angular/core';




import { PointMap } from './../../model/map/point';
import { User } from './../../model/Model/Utilisateur';
import { UserServiceFireBase } from './../../service/core/user.service';




declare let bootstrap: any;

@Component({
  selector: 'app-first-reservation-div',
  templateUrl: './first-reservation-div.component.html',
  styleUrls: ['./first-reservation-div.component.css']
})
export class FirstReservationDivComponent implements OnInit, AfterViewInit {
  is_first_reservation = true
  map: L.Map;
  @ViewChild('mapContainer', { static: false }) mapContainer!: ElementRef;
  selectedTab: string = 'creditCard'; // Onglet par défaut
  @Input() height = '80%'
  users: User[];
  usersByCountry: { [key: string]: User[] } = {};

  user: User;
  currentIndex = 0
  indexCountry = 0
  @Input() is_always_saved: boolean = false
  @Input() after_reservation = true
  circleData: any;
  circlePaint: any;

  constructor(private mapService: MapService, private userServiceFireBase: UserServiceFireBase, private userService: UserService) { }
  marginBottomValue: string = '0px'; // Valeur par défaut de margin-bottom
  center: L.LatLngTuple = [48.8566, 2.3522];
  zoom = 10;
  marker: L.LatLngTuple;
  markerPosition: L.LatLngTuple = [48.8566, 2.3522];

  onMapMove() {
    if (this.map) {
      this.markerPosition = [this.map.getCenter().lat, this.map.getCenter().lng];
    }
  }
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    const screenHeight = window.innerWidth;
    if (screenHeight < 991) {
      this.marginBottomValue = this.height;
    } else {
      this.marginBottomValue = '0px';
    }
  }
  ngOnInit(): void {
    const screenHeight = window.innerWidth;
    if (screenHeight < 991) {
      this.marginBottomValue = this.height;
    } else {
      this.marginBottomValue = '0px';
    }
    this.userService.get({joined: 1}).subscribe(users=>{
      console.log('userssss ',users)
      this.users = users
      this.usersByCountry = this.groupUsersByCountry(users);

      this.user = this.userServiceFireBase.getCurrentUser()
      setTimeout(() => {
        let points: PointMap[] = []
        for (const user of this.users) {
          let p = new PointMap()
          p.lat = user.lattitude
          p.lng = user.longitude
          p.name = user.name
          if(p.lat && p.lng)
            points.push(p)
        }
        console.log('pointssss ',points)
      }, 1000);
    })

    var myModal = new bootstrap.Modal(document.getElementById('addressModal'));
    console.log(myModal)
    myModal._element.addEventListener('shown.bs.modal', function (e) {
      // do something...
    });
    myModal._element.addEventListener('hidden.bs.modal', function (e) {
      // do something...
    });
  }

  ngAfterViewInit() {
    // Initialiser la carte Leaflet
    if (this.mapContainer) {
      this.map = L.map(this.mapContainer.nativeElement, {
        center: this.center,
        zoom: this.zoom,
        zoomControl: true
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 22
      }).addTo(this.map);
    }

    this.circleData = {
      'type': 'FeatureCollection',
      'features': [{
        'type': 'Feature',
        'geometry': {
          'type': 'Point',
          'coordinates': [this.center[1], this.center[0]]
        }
      }]
    };
    this.circlePaint = {
      'circle-radius': 10,
      'circle-color': '#007cbf',
      'circle-opacity': 0.5
    };
  }

  selectTab(tab: string): void {
    this.selectedTab = tab;
  }

  onClickOnContinent(coordinates: { lat: number, lng: number }, index: number, zoom = 2.0) {
    this.currentIndex = index;
    this.marker = [coordinates.lat, coordinates.lng]
    this.center = [coordinates.lat, coordinates.lng]
    this.markerPosition = [coordinates.lat, coordinates.lng]
    if (this.map) {
      this.map.setView([coordinates.lat, coordinates.lng], zoom);
    }
  }

  centerOnUser(user: any) {
    this.marker = [user.lattitude, user.longitude]
    this.center = [user.lattitude, user.longitude]
    this.markerPosition = [user.lattitude, user.longitude]
    if (this.map) {
      this.map.setView([user.lattitude, user.longitude], 10);
    }
  }

  groupUsersByCountry(users: any[]): { [key: string]: any[] } {
    return users.reduce((result, user) => {
      const country = user.country;
      if (!result[country]) {
        result[country] = [];
      }
      result[country].push(user);
      return result;
    }, {});
  }

  setFirstresrvation() {
    this.is_first_reservation = false;
  }
  getMarkerData(): any {
    this.circleData = {
      'type': 'FeatureCollection',
      'features': [{
        'type': 'Feature',
        'geometry': {
          'type': 'Point',
          'coordinates': [this.center[1], this.center[0]]
        }
      }]
    };
    this.circlePaint = {
      'circle-radius': 10,
      'circle-color': '#007cbf',
      'circle-opacity': 0.5
    };
    return {
      'type': 'FeatureCollection',
      'features': [{
        'type': 'Feature',
        'geometry': {
          'type': 'Point',
          'coordinates': [this.center[1], this.center[0]]
        },
        'properties': {}
      }]
    };
  }
  getCountryKeys(): string[] {
    return Object.keys(this.usersByCountry);
  }
}
