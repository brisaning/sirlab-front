import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';

import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { MaterialModule } from 'src/app/material.module';
import { ModulesComponent } from './modules/modules.component';
import { RolesComponent } from './roles/roles.component';
import { PermissionsComponent } from './permissions/permissions.component';
import { ParametersComponent } from './parameters/parameters/parameters.component';
import { ParametersArraysComponent } from './parameters/parameters-arrays/parameters-arrays.component';
import { ParametersComponentsComponent } from './parameters/parameters-components/parameters-components.component';
import { ParametersActivitiesComponent } from './parameters/parameters-activities/parameters-activities.component';
import { ParametersGroupsComponent } from './parameters/parameters-groups/parameters-groups.component';
import { UsersComponent } from './users/users.component';
import { SharedModule } from '../../shared/shared.module';

import { ReactiveFormsModule } from '@angular/forms';
import { ParametersVariableComponent } from './parameters/parameters-variable/parameters-variable.component';
import { ParametersMethodComponent } from './parameters/parameters-method/parameters-method.component';
import { ParametersTechnicalComponent } from './parameters/parameters-technical/parameters-technical.component';
import { ParametersAccreditationComponent } from './parameters/parameters-accreditation/parameters-accreditation.component';
@NgModule({
  declarations: [
    AdminComponent,
    ModulesComponent,
    RolesComponent,
    PermissionsComponent,
    ParametersComponent,
    ParametersArraysComponent,
    ParametersComponentsComponent,
    ParametersActivitiesComponent,
    ParametersGroupsComponent,
    UsersComponent,
    ParametersVariableComponent,
    ParametersMethodComponent,
    ParametersTechnicalComponent,
    ParametersAccreditationComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    AdminRoutingModule,
    LayoutsModule,
    MaterialModule,
    SharedModule,
    ReactiveFormsModule,
  ],
})
export class AdminModule {}
