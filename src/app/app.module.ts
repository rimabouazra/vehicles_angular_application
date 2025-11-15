import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ModeleListeComponent } from './modele-liste/modele-liste.component';
import { ModeleDetailComponent } from './modele-detail/modele-detail.component';
import { ListeMarquesComponent } from './liste-marques/liste-marques.component';
import { MarqueDetailComponent } from './marque-detail/marque-detail.component';

import { MatTableModule } from '@angular/material/table'
import { MatPaginatorModule } from '@angular/material/paginator'
import { MatSortModule } from '@angular/material/sort'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'

import {HttpClientModule} from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'

import { ConfigService } from './config.service';

import { MatDialogModule } from '@angular/material/dialog';

import { MatIconModule } from '@angular/material/icon';

import { ModalModule } from 'ngx-bootstrap/modal';

import { MatButtonModule } from '@angular/material/button';
import { CarouselModule } from 'ngx-bootstrap/carousel';

import { FormsModule } from '@angular/forms';
import { BsModalService } from 'ngx-bootstrap/modal';

import { MatListModule } from '@angular/material/list';

import { MatTooltipModule } from '@angular/material/tooltip';

import { MatSlideToggleModule } from '@angular/material/slide-toggle';
@NgModule({
  declarations: [
    AppComponent,
    ModeleListeComponent,
    ModeleDetailComponent,
    ListeMarquesComponent,
    MarqueDetailComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    BrowserAnimationsModule,
    MatDialogModule,
    MatIconModule,
    MatButtonModule,
    CarouselModule.forRoot(),
    FormsModule,
    MatListModule,
    MatTooltipModule,
    MatSlideToggleModule,
  ],
  providers: [ConfigService,BsModalService],
  bootstrap: [AppComponent]
})
export class AppModule { }

