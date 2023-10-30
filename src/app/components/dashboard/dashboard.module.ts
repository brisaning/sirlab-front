import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';

import { MaterialModule } from 'src/app/material.module';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { ParametersComponent } from './parameters/parameters.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { ParametersArraysComponent } from './parameters-arrays/parameters-arrays.component';
import { ParametersComponentsComponent } from './parameters-components/parameters-components.component';
import { ParametersActivitiesComponent } from './parameters-activities/parameters-activities.component';
import { ParametersGroupsComponent } from './parameters-groups/parameters-groups.component';
@NgModule({
  declarations: [
    DashboardComponent,
    ParametersComponent,
    ParametersArraysComponent,
    ParametersComponentsComponent,
    ParametersActivitiesComponent,
    ParametersGroupsComponent
  ],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    MaterialModule,
    LayoutsModule,
    SharedModule
  ]
})
export class DashboardModule { }
