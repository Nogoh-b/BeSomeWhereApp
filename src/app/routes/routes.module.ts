import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { ComponentsModule } from './../components/components.module';
import { SharedModule } from './../shared/shared.module';

import { ChooseItemsComponent } from './choose-items/choose-items.component';
import { ChoosePassengersComponent } from './choose-passengers/choose-passengers.component';
import { ChoosePointComponent } from './choose-point/choose-point.component';
import { ChooseSchedulesComponent } from './choose-schedules/choose-schedules.component';
import { ChooseServicesComponent } from './choose-services/choose-services.component';
import { DetailsComponent } from './details/details.component';
import { ListComponent } from './list/list.component';
import { OrderComponent } from './order/order.component';
import { RoutesRoutingModule } from './routes-routing.module';



@NgModule({
  declarations: [
    ChoosePointComponent,
    ChooseSchedulesComponent,
    ChoosePassengersComponent,
    ChooseItemsComponent,
    OrderComponent,
    ListComponent,
    DetailsComponent, 
    ChooseServicesComponent
  ],
  imports: [
    CommonModule,
    RoutesRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    ComponentsModule
  ]
})
export class RoutesModule { }
