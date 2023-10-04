import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // Importa ReactiveFormsModule
import { FlexLayoutModule } from "@angular/flex-layout";

//Material
import { MaterialModule } from './material.module';

//custom
import { RoleDirective } from './diectives/role/role.directive';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { environment } from './environment/environment ';
import { GeneralTable } from './general-table/general-table.component';
@NgModule({
  declarations: [
    GeneralTablet
  ],
  imports: [
  ],
  providers: [],
  bootstrap: []
})
export class SharedModule { }
