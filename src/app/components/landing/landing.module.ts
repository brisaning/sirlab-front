import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LandingRoutingModule } from './landing-routing.module';
import { LandingComponent } from './landing.component';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { ForbiddenComponent } from './forbidden/forbidden.component';


@NgModule({
  declarations: [
    LandingComponent,
    ForbiddenComponent
  ],
  imports: [
    CommonModule,
    LandingRoutingModule,
    LayoutsModule
  ]
})
export class LandingModule { }
