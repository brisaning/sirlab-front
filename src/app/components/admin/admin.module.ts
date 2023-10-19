import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing.module';
import { AdminComponent } from './admin.component';

import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { MaterialModule } from 'src/app/material.module';
import { ModulesComponent } from './modules/modules.component';
import { RolesComponent } from './roles/roles.component';
import { PermissionsComponent } from './permissions/permissions.component';
import { ParametricComponent } from './parametric/parametric.component';
import { UsersComponent } from './users/users.component';
import { SharedModule } from "../../shared/shared.module";


@NgModule({
    declarations: [
        AdminComponent,
        ModulesComponent,
        RolesComponent,
        PermissionsComponent,
        ParametricComponent,
        UsersComponent
    ],
    imports: [
        CommonModule,
        AdminRoutingModule,
        LayoutsModule,
        MaterialModule,
        SharedModule
    ]
})
export class AdminModule { }
