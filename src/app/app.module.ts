import { LOCALE_ID, NgModule } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeParaguay from '@angular/common/locales/es-PY';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { IonicModule, IonicRouteStrategy } from '@ionic/angular/lazy';

import { AppComponent } from './app.component';
import { AppRoutingModule } from './app-routing.module';
import { provideHttpClient } from '@angular/common/http';

// Configuración del formato que usamos en Paraguay.
registerLocaleData(localeParaguay);

@NgModule({
  declarations: [
    AppComponent
  ],

  imports: [
    BrowserModule,
    AppRoutingModule,
    IonicModule.forRoot()
  ],

  providers: [
    provideHttpClient(),
    { provide: LOCALE_ID, useValue: 'es-PY' },
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy }
  ],

  bootstrap: [
    AppComponent
  ]

})
export class AppModule {}
