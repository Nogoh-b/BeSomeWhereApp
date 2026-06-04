import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { MapService } from 'src/app/service/map/map.service';

@Component({
  selector: 'app-input-search-adress',
  templateUrl: './input-search-adress.component.html',
  styleUrls: ['./input-search-adress.component.css']
})
export class InputSearchAdressComponent implements OnInit, OnDestroy {

  @Output() addressChange = new EventEmitter<string>()
  @Input() address
  points:any[] = []
  private query$ = new Subject<string>()
  private sub?: Subscription
  constructor( private mapService: MapService,) { }

  ngOnInit(): void {
    // debounceTime + switchMap : une seule requête après la frappe, et on annule celle en vol
    this.sub = this.query$.pipe(
      debounceTime(400),
      distinctUntilChanged(),
      switchMap(q => this.mapService.search({ q }))
    ).subscribe(points => {
      this.points = this.mapService.transformResponse(points).items
    })
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe()
  }

  updateAdress(e){
    this.addressChange.emit(e.target.value)
  }
  textInput(e){
    this.addressChange.emit(e)
    this.query$.next(e)
  }



}
