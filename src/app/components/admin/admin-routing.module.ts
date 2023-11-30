import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ModulesComponent } from './modules/modules.component';
import { PermissionsComponent } from './permissions/permissions.component';
import { ParametersComponent } from './parameters/acreditacion/parameters/parameters.component';
import { ParametersArraysComponent } from './parameters/acreditacion/parameters-arrays/parameters-arrays.component';
import { ParametersComponentsComponent } from './parameters/acreditacion/parameters-components/parameters-components.component';
import { ParametersActivitiesComponent } from './parameters/acreditacion/parameters-activities/parameters-activities.component';
import { ParametersGroupsComponent } from './parameters/acreditacion/parameters-groups/parameters-groups.component';
import { ParametersVariableComponent } from './parameters/acreditacion/parameters-variable/parameters-variable.component';
import { ParametersTechnicalComponent } from './parameters/acreditacion/parameters-technical/parameters-technical.component';
import { ParametersMethodComponent } from './parameters/acreditacion/parameters-method/parameters-method.component';
import { ParametersAllComponent } from './parameters/acreditacion/parameters-all/parameters-all.component';
import { RolesComponent } from './roles/roles.component';
import { UsersComponent } from './users/users.component';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      { path: '', component: UsersComponent },
      { path: 'users', component: UsersComponent },
      { path: 'modules', component: ModulesComponent },
      { path: 'permissions', component: PermissionsComponent },
      { path: 'roles', component: RolesComponent },
      { path: 'parametros', component: ParametersComponent },
      {
        path: 'parametros-filtros',
        component: ParametersAllComponent,
      },
      {
        path: 'parametros-matrices/:nameParametro',
        component: ParametersArraysComponent,
      },
      {
        path: 'parametros-componentes/:idParametroMatriz',
        component: ParametersComponentsComponent,
      },
      {
        path: 'parametros-actividades/:idParametroMatriz/:idParametroComponente',
        component: ParametersActivitiesComponent,
      },
      {
        path: 'parametros-grupos/:idParametroMatriz/:idParametroComponente/:idParametroActividad',
        component: ParametersGroupsComponent,
      },
      {
        path: 'parametros-variables/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo',
        component: ParametersVariableComponent,
      },
      {
        path: 'parametros-tecnica/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo/:idParametroVariable',
        component: ParametersTechnicalComponent,
      },
      {
        path: 'parametros-metodo/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo/:idParametroVariable/:idParametroTecnica',
        component: ParametersMethodComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
