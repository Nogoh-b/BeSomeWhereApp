import { PointService } from 'src/app/service/point/point.service';
import { ToastComponent } from './../../shared/toast/toast.component';
import { RouteService } from './../../service/route/route.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';
import { Point } from 'src/app/model/Model/Point';
import * as globals from 'src/global';
import { RouteStatus } from 'src/app/model/Model/Route';
import { HomeSearch1Component } from 'src/app/components/home-search1/home-search1.component';
import { MapService } from 'src/app/service/map/map.service';
import { SharedService } from 'src/app/service/shared/shared.service';
import { MapboxService } from 'src/app/service/mapbox.service';
import * as maplibregl from 'maplibre-gl';

@Component({
  selector: 'app-choose-point',
  templateUrl: './choose-point.component.html',
  styleUrls: ['./choose-point.component.css']
})
export class ChoosePointComponent implements AfterViewInit {
  @ViewChild('h') h ;
  extra: any;
  @ViewChild(ToastComponent) toast_c: ToastComponent;
  @ViewChild(HomeSearch1Component) search_c: HomeSearch1Component;

  // Instance MapLibre controlee imperativement (pas de bindings reactifs)
  private mapInstance: maplibregl.Map | null = null;
  private mapMarkers: maplibregl.Marker[] = [];
  private selectedMarker: maplibregl.Marker | null = null;

  aroundPoints: Point[] ;
  selected_adr: Point ;
  selected_index: number ;

  mapStyle: any;
  center: [number, number] = [4.35121, 50.8551];

  station_:Point
  address: Point
  loading = false;
  showContent: boolean = false;
  informationReaded: boolean = false;

  openContent() {
    this.showContent = true;
  }

  closeContent() {
    this.showContent = false;
  }
  constructor(private router: Router,
    private route: ActivatedRoute,
    private mapboxService: MapboxService,
    private mapService: MapService,
    private pointService: PointService ,
    private sharedService : SharedService,
    private routeService: RouteService) {
    this.mapStyle = this.mapboxService.mapStyle;
    this.route.queryParams.subscribe(params => {
      this.extra = params;
    })
    console.log('this.extra ',typeof this.extra.s  );
  }

  // Callback quand la map MapLibre est prete
  onMapLoad(map: maplibregl.Map) {
    this.mapInstance = map;
    // Si le center a deja ete mis a jour avant le load, on y va
    if (this.center) {
      this.mapInstance.setCenter(this.center);
      this.mapInstance.setZoom(12);
    }
  }

  ngAfterViewInit(): void {
    this.center = this.mapboxService.getCenter();

    if(!this.extra.station){
      this.aroundPoints = []
    }

    this.pointService.getPoint(this.extra.station).subscribe(result => {
      this.station_ =  result.id ? result : new Point()
      console.log(this.station_ , 'station_ ')
      setTimeout(() => {
        this.search_c && this.search_c.init(this.station_)
        this.mapService.search({q: this.extra.address}).subscribe(result =>{
          console.log('init()=>choosePoint() ', result)
          if(this.mapService.transformResponse(result).items.length === 0 && this.extra.station){
          this.toast_c.open('Be Somewhere', 'Addresse non valide', 3000)
          }
          if(this.extra && this.extra.station){
            let point = new Point()
            point.address = this.extra.address
            point.lattitude = this.mapService.transformResponse(result).items[0].position.lat
            point.longitude = this.mapService.transformResponse(result).items[0].position.lng
            this.address = point
            this.search_c && this.search_c.searchAroundPoints(this.address, this.station_)
          }
          else{
            this.aroundPoints = []
          }
        })
      }, 900);
    })
  }

  isSwitched(s){
    return s && JSON.parse(s)
  }

  points_retreived(points: Point[]){
    if(points.length === 0){
      this.toast_c.open('Aucun point aux alentours de votre adresse !')
    }
    this.aroundPoints = points
    console.log(' choosepoint() => Point  ', points);
    const centerPoint = this.aroundPoints.length > 0 ? this.aroundPoints[0] : this.address
    this.flyTo(centerPoint)
    this.addAroundPointMarkers()
  }

  onSearch(adr, d){
    this.selected_index = -1
    this.selected_adr = null
    this.aroundPoints = null
    this.clearAllMarkers()
    if(!this.address){
      this.address = new Point()
    }
    this.sharedService.scroll(d,-100)
    this.address.address = adr
  }

  setPoint(i, d){
    this.markOrUnMark(i)
    setTimeout(() => {
      this.sharedService.scroll(d,-100)
    }, 150);
  }

  convertSeconds(seconds: number): string {
    return globals.convertSeconds(seconds)
  }

  // --- Controle imperatif de la map ---

  flyTo(point: Point) {
    this.center = [point.longitude, point.lattitude];
    if (this.mapInstance) {
      this.mapInstance.flyTo({ center: this.center, zoom: 12 });
    }
  }

  clearAllMarkers() {
    this.mapMarkers.forEach(m => m.remove());
    this.mapMarkers = [];
    if (this.selectedMarker) {
      this.selectedMarker.remove();
      this.selectedMarker = null;
    }
  }

  addAroundPointMarkers() {
    // Supprimer les anciens markers
    this.clearAllMarkers();
    if (!this.mapInstance || !this.aroundPoints) return;

    this.aroundPoints.forEach((point, i) => {
      const el = document.createElement('div');
      el.innerHTML = '<i class="fa-map-marker-alt fas" style="font-size: 1.5rem; color: #dc3545; cursor: pointer;"></i>';
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        this.setPoint(i, '.btn-search');
      });

      const marker = new maplibregl.Marker({ element: el })
        .setLngLat([point.longitude, point.lattitude])
        .addTo(this.mapInstance);
      this.mapMarkers.push(marker);
    });
  }

  updateSelectedMarker(point: Point) {
    if (this.selectedMarker) {
      this.selectedMarker.remove();
    }
    if (!this.mapInstance) return;

    // Mettre a jour les couleurs : rouge par defaut, bleu pour le selectionne
    this.mapMarkers.forEach((m, i) => {
      const icon = m.getElement().querySelector('i');
      if (icon) {
        icon.style.color = (i === this.selected_index) ? '#0d6efd' : '#dc3545';
      }
    });

    // Ajouter un marker special pour le point selectionne
    const el = document.createElement('div');
    el.innerHTML = '<img src="assets/img/map_point.png" alt="Selected" style="width: 40px; height: 40px;" />';

    this.selectedMarker = new maplibregl.Marker({ element: el, anchor: 'bottom' })
      .setLngLat([point.longitude, point.lattitude])
      .addTo(this.mapInstance);
  }

  markOrUnMark(index){
    console.log(this.aroundPoints[index], ' ', this.h.date)
    this.selected_adr = this.aroundPoints[index]
    this.selected_index = index
    this.updateSelectedMarker(this.selected_adr)
    this.flyTo(this.selected_adr)
  }

  getRoute(switched){
    if(!this.informationReaded){
      return
    }

    const dateString: string = this.h.date;
    const inputDate: Date = new Date(dateString);
    const startDate: Date = new Date('2024-11-01');
    const endDate: Date = new Date('2024-11-11');

    if (inputDate >= startDate && inputDate <= endDate) {
      this.toast_c.open('BeSomeWhere','routeInteruption',30000)
      return
    }

    console.log('station/gare ', this.h.station)
    console.log('adresse ', this.selected_adr)
    let pointA : Point = this.h.switched ? this.h.station : this.selected_adr
    let pointB : Point = !this.h.switched ? this.h.station : this.selected_adr

    this.loading = true
    const queryParams = {starting_date : this.h.date, point_a : this.h.station.id , point_b : this.selected_adr.id , status : RouteStatus.Available.toString(), to_station : !switched ? 1 : 0}
    this.routeService.get(queryParams).subscribe(result =>{
        setTimeout(() => {
        this.loading = false
        const desc = result.length >0  ? '' : 'NoSharedTaxi'
        if(result.length === 0)
          this.toast_c.open('BeSomeWhere',desc,30000)
        if(result.length > 0){
          this.router.navigate(['trajets/creation/2'], {queryParams} )
        }
      }, 1000);
      console.log(result);
    })
  }

}
