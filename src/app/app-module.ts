import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Premier } from './premier/premier';
import { Appareil } from './appareil/appareil';
import { Authentif } from './authentif/authentif';
import { AppareilDashboard } from './appareil-dashboard/appareil-dashboard';
import { Welcome } from './welcome/welcome';
import { Contact } from './contact/contact';
import { AppareilDetail } from './appareil-detail/appareil-detail';

@NgModule({
  declarations: [
    App,
    Premier,
    Appareil,
    Authentif,
    AppareilDashboard,
    Welcome,
    Contact,
    AppareilDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
