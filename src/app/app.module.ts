import { NgCircleProgressModule } from 'ng-circle-progress';
import { TooltipModule } from 'ng2-tooltip-directive';
import { NgPipesModule } from 'ngx-pipes';
import { LocationStrategy, HashLocationStrategy, registerLocaleData } from '@angular/common';
import { DatePipe } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import localeFr from '@angular/common/locales/fr';
import { CUSTOM_ELEMENTS_SCHEMA, LOCALE_ID, NgModule } from '@angular/core';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';

import { environment } from '../environments/environment';
import { ComponentsAdminModule } from './admin/components-admin/components-admin.module';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ArticleDetailsComponent } from './article/article-details/article-details.component';
import { ArticleListComponent } from './article/article-list/article-list.component';
// import { AngularFirestoreModule } from '@angular/fire/firestore';
import { ChecklistModule } from './checklist/checklist.module';
import { CommunityComponent } from './community/community.component';
import { ComponentsModule } from './components/components.module';
import { AuthGuard } from './guards/auth.guard';
import { HomeComponent } from './home/home.component';
import { AboutUsComponent } from './orthers/about-us/about-us.component';
import { SecurityCovidPageComponent } from './orthers/security-covid-page/security-covid-page.component';
import { SecurityNetworkComponent } from './orthers/security-network/security-network.component';
import { StartingPointComponent } from './orthers/starting-point/starting-point.component';
import { ConditionsOfSaleComponent } from './pages_utils/conditions-of-sale/conditions-of-sale.component';
import { LastCommunicationComponent } from './pages_utils/last-communication/last-communication.component';
import { TermsOfUseAndPrivacypolicyComponent } from './pages_utils/terms-of-use-and-privacypolicy/terms-of-use-and-privacypolicy.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthService } from './service/core/auth.service';
import { UserServiceFireBase } from './service/core/user.service';
import { TranslationService } from './service/translation/translation.service';
import { SharedModule } from './shared/shared.module';

// import { NgxStripeModule } from 'ngx-stripe';
// import {JpImagePreloadModule} from 'ng-image-preload';
// NgxStripeModule.forRoot('***your-stripe-publishable-key***'),
// function initializeApp(translationService: TranslationService) {
//   return () => translationService.setLanguage('fr'); // Définissez la langue initiale ici
// }
registerLocaleData(localeFr, 'fr');

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    ProfileComponent,
    CommunityComponent,
    ArticleListComponent,
    ArticleDetailsComponent,
    AboutUsComponent,
    SecurityCovidPageComponent,
    StartingPointComponent,
    SecurityNetworkComponent,
    ConditionsOfSaleComponent,
    LastCommunicationComponent,
    TermsOfUseAndPrivacypolicyComponent
  ],
  imports: [
    BrowserModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    // JpImagePreloadModule.forRoot(),
    // AngularFirestoreModule, // imports firebase/firestore, only needed for database features
    AngularFireAuthModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    RouterModule,
    ComponentsModule.forRoot(),
    ReactiveFormsModule,
    NgPipesModule,
    FormsModule,
    TooltipModule,
    HttpClientModule,
    SharedModule,
    ComponentsAdminModule,
    // IvyCarouselModule,
    NgCircleProgressModule.forRoot({
      "radius": 40,
      "outerStrokeColor": "#1b7eba",
      "innerStrokeColor": "#a5dbfd",
      "showSubtitle": false}),
      ChecklistModule.forRoot(),
      ComponentsModule.forRoot()

    ],
  exports:[ 
  ]
,
    providers: [TranslationService, AuthService,{ provide: LocationStrategy, useClass: HashLocationStrategy },{ provide: LOCALE_ID, useValue: 'fr' }, UserServiceFireBase, DatePipe, AuthGuard],
  bootstrap: [AppComponent],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],

})
export class AppModule { }
