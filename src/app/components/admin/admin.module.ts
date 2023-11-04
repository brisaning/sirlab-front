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
import { ParametersComponent } from './parameters/parameters.component';
import { UsersComponent } from './users/users.component';
import { SharedModule } from '../../shared/shared.module';

import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    AdminComponent,
    ModulesComponent,
    RolesComponent,
    PermissionsComponent,
    ParametersComponent,
    UsersComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    AdminRoutingModule,
    LayoutsModule,
    MaterialModule,
    SharedModule,
    ReactiveFormsModule
  ],
})
export class AdminModule {}
