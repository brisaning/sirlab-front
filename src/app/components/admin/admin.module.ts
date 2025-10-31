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
import { ParametersComponent } from './parameters/acreditacion/parameters/parameters.component';
import { ParametersArraysComponent } from './parameters/acreditacion/parameters-arrays/parameters-arrays.component';
import { ParametersComponentsComponent } from './parameters/acreditacion/parameters-components/parameters-components.component';
import { ParametersActivitiesComponent } from './parameters/acreditacion/parameters-activities/parameters-activities.component';
import { ParametersGroupsComponent } from './parameters/acreditacion/parameters-groups/parameters-groups.component';
import { UsersComponent } from './users/users.component';
import { SharedModule } from '../../shared/shared.module';

import { ReactiveFormsModule } from '@angular/forms';
import { ParametersVariableComponent } from './parameters/acreditacion/parameters-variable/parameters-variable.component';
import { ParametersMethodComponent } from './parameters/acreditacion/parameters-method/parameters-method.component';
import { ParametersTechnicalComponent } from './parameters/acreditacion/parameters-technical/parameters-technical.component';
import { ParametersAccreditationComponent } from './parameters/acreditacion/parameters-accreditation/parameters-accreditation.component';
import { ParametersAllComponent } from './parameters/acreditacion/parameters-all/parameters-all.component';
import { ParametersTipofuentemovilComponent } from './parameters/autorizacion/parameters-tipofuentemovil/parameters-tipofuentemovil.component';
import { ParametersActividadesAutorizacionComponent } from './parameters/autorizacion/parameters-actividades-autorizacion/parameters-actividades-autorizacion.component';
import { ParametersMetodosAutorizacionComponent } from './parameters/autorizacion/parameters-metodos-autorizacion/parameters-metodos-autorizacion.component';
import { ParametersAllAutorizacionComponent } from './parameters/autorizacion/parameters-all-autorizacion/parameters-all-autorizacion.component';
import { ParametersTarifasComponent } from './parameters/administracion/parameters-tarifas/parameters-tarifas.component';
import { ParamterspordiasComponent } from './parameters/administracion/paramterspordias/paramterspordias.component';
import { ParametrizacionComponent } from './parametrizacion/parametrizacion.component';
import { ModuloEspecialidadesComponent } from './modulo-especialidades/modulo-especialidades.component';
import { DialogEspecialidadComponent } from './modulo-especialidades/dialog-especialidad.component';
import { DesistimientoVoluntarioComponent } from './desistimiento-voluntario/desistimiento-voluntario.component';
import { BreadcrumbComponent } from './parameters/acreditacion/breadcrumb/breadcrumb.component';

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
    ParametersAllComponent,
    ParametersTipofuentemovilComponent,
    ParametersActividadesAutorizacionComponent,
    ParametersMetodosAutorizacionComponent,
    ParametersAllAutorizacionComponent,
    ParametersTarifasComponent,
    ParamterspordiasComponent,
    ParametrizacionComponent,
    ModuloEspecialidadesComponent,
    DialogEspecialidadComponent,
    DesistimientoVoluntarioComponent,
    BreadcrumbComponent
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
