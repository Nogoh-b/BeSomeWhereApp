import { NgCircleProgressModule } from 'ng-circle-progress';
import { TooltipModule } from 'ng2-tooltip-directive';
import { CarouselModule } from 'ngx-bootstrap/carousel';

import { ModalModule } from 'ngx-bootstrap/modal';
import { NgPipesModule } from 'ngx-pipes';
import { CommonModule } from '@angular/common';
import { ModuleWithProviders, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';
import { ChecklistStateComponent } from './checklist-state/checklist-state.component';
import { ComponentsRoutingModule } from './components-routing.module';
import { ContactListComponent } from './contact-list/contact-list.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { FilesViewComponent } from './files-view/files-view.component';
import { FirstReservationDivComponent } from './first-reservation-div/first-reservation-div.component';
import { FolderStateComponent } from './folder-state/folder-state.component';
import { FooterComponent } from './footer/footer.component';
import { HomeAboutComponent } from './home-about/home-about.component';
import { HomeAdsComponent } from './home-ads/home-ads.component';
import { HomeCardBlogComponent } from './home-card-blog/home-card-blog.component';
import { HomeChecklistComponent } from './home-checklist/home-checklist.component';
import { HomeSearchComponent } from './home-search/home-search.component';
import { HomeSearch1Component } from './home-search1/home-search1.component';
import { HomeTrajetComponent } from './home-trajet/home-trajet.component';
import { HomeVisitComponent } from './home-visit/home-visit.component';
import { InputSearchAdressComponent } from './input-search-adress/input-search-adress.component';
import { InputSearchStationComponent } from './input-search-station/input-search-station.component';
import { LanguageSelectorComponent } from './language-selector/language-selector.component';
import { ModalAddAddressComponent } from './modal-add-address/modal-add-address.component';
import { ModalLoginComponent } from './modal-login/modal-login.component';
import { ModalRegisterComponent } from './modal-register/modal-register.component';
import { ModalResetPwdComponent } from './modal-reset-pwd/modal-reset-pwd.component';
import { ModalUserEditComponent } from './modal-user-edit/modal-user-edit.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
// import { CarouselModule } from 'ngx-owl-carousel-o';
import { PaymentsComponent } from './payments/payments.component';
import { PreloaderChecklistCreateComponent } from './preloader-checklist-create/preloader-checklist-create.component';
import { PreloaderChecklistDetailsComponent } from './preloader-checklist-details/preloader-checklist-details.component';
import { PreloaderChecklistListComponent } from './preloader-checklist-list/preloader-checklist-list.component';
import { PreloaderHomeComponent } from './preloader-home/preloader-home.component';
import { PreloaderImgComponent } from './preloader-img/preloader-img.component';
import { PreloaderRouteDetailsComponent } from './preloader-route-details/preloader-route-details.component';
import { PreloaderRouteListComponent } from './preloader-route-list/preloader-route-list.component';
import { PreloaderComponent } from './preloader/preloader/preloader.component';
import { PricingComponent } from './pricing/pricing.component';
import { ProposedChecklistComponent } from './proposed-checklist/proposed-checklist.component';
import { StripCardComponent } from './strip-card/strip-card.component';
import { StripeFormComponent } from './stripe-form/stripe-form.component';
import { StripeComponent } from './stripe-payment/stripe.component';
import { ToolsbarChecklistComponent } from './toolsbar-checklist/toolsbar-checklist.component';



@NgModule({
  declarations: [
    NavBarComponent, 
    HomeTrajetComponent,
    FooterComponent,
    HomeChecklistComponent,
    HomeCardBlogComponent,
    HomeSearchComponent,
    HomeVisitComponent,
    HomeAboutComponent,
    HomeAdsComponent,
    ChecklistStateComponent,
    ProposedChecklistComponent,
    FolderStateComponent,
    ToolsbarChecklistComponent,
    FilesViewComponent,
    ModalLoginComponent,
    ModalRegisterComponent,
    PreloaderHomeComponent,
    PreloaderRouteDetailsComponent,
    PreloaderRouteListComponent,
    PreloaderChecklistListComponent,
    PreloaderChecklistDetailsComponent,
    PreloaderChecklistCreateComponent,
    HomeSearch1Component,
    PreloaderComponent,
    InputSearchStationComponent,
    InputSearchAdressComponent,
    FirstReservationDivComponent,
    ModalUserEditComponent,
    ModalAddAddressComponent,
    ModalResetPwdComponent,
    PricingComponent,
    PaymentsComponent,
    ContactUsComponent,
    ContactListComponent,
    PreloaderImgComponent,
    PreloaderImgComponent,
    StripeFormComponent,
    StripCardComponent,
    StripeComponent,
    LanguageSelectorComponent
  ],
  imports: [
    CommonModule,
    // CarouselModule,
    ComponentsRoutingModule,
    CarouselModule.forRoot(),
    NgPipesModule,
    SharedModule,
    TooltipModule,
    // IvyCarouselModule,
    ModalModule.forRoot(),
    ReactiveFormsModule,
    FormsModule,
    NgCircleProgressModule.forRoot({
      "radius": 40,
      "outerStrokeColor": "#1b7eba",
      "innerStrokeColor": "#a5dbfd",
      "showSubtitle": false}),
    ],
    exports: [
      ContactUsComponent,
      ModalUserEditComponent,
      ModalAddAddressComponent,
      InputSearchStationComponent,
      FirstReservationDivComponent,
      ModalResetPwdComponent,
      InputSearchAdressComponent,
      PreloaderHomeComponent,
      HomeSearch1Component,
      PricingComponent,
      ContactListComponent,
      PaymentsComponent,
      PreloaderComponent,
      PreloaderRouteDetailsComponent,
      PreloaderRouteListComponent,
      PreloaderChecklistListComponent,
      PreloaderChecklistDetailsComponent,
      PreloaderChecklistCreateComponent,
      ChecklistStateComponent,
      FolderStateComponent,
      ModalLoginComponent,
      ModalRegisterComponent,
      ToolsbarChecklistComponent,
      FilesViewComponent,
      ProposedChecklistComponent,
      NavBarComponent,
      HomeAboutComponent,
      HomeAdsComponent,
      HomeTrajetComponent,
      HomeCardBlogComponent,
      HomeVisitComponent,
      FooterComponent,
      HomeChecklistComponent,
      HomeSearchComponent,
      StripeFormComponent,
      PreloaderImgComponent,
      StripCardComponent,
      LanguageSelectorComponent,
      StripeComponent
    ]
})
export class ComponentsModule {
  static forRoot(): ModuleWithProviders <ComponentsModule>  {
    return {
      //At this point I can set any other class than FeatureModuleA for root
      //So lets create a FeatureRootModuleA class: see below!
      ngModule: ComponentsModule //should be: FeatureRootModuleA
    };
  }
 }
