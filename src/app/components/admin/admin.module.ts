import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';

import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { MaterialModule } from 'src/app/material.module';


@NgModule({
  declarations: [
    AdminComponent
  ],
  imports: [
    CommonModule,
    AdminRoutingModule,
    LayoutsModule,
    MaterialModule
  ]
})
export class AdminModule { }
