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
import { ParametersTipofuentemovilComponent } from './parameters/autorizacion/parameters-tipofuentemovil/parameters-tipofuentemovil.component';
import { ParametersActividadesAutorizacionComponent } from './parameters/autorizacion/parameters-actividades-autorizacion/parameters-actividades-autorizacion.component';
import { ParametersMetodosAutorizacionComponent } from './parameters/autorizacion/parameters-metodos-autorizacion/parameters-metodos-autorizacion.component';
import { ParametersAllAutorizacionComponent } from './parameters/autorizacion/parameters-all-autorizacion/parameters-all-autorizacion.component';
import { RolesComponent } from './roles/roles.component';
import { UsersComponent } from './users/users.component';
import { ParametersTarifasComponent } from './parameters/administracion/parameters-tarifas/parameters-tarifas.component';
import { ParamterspordiasComponent } from './parameters/administracion/paramterspordias/paramterspordias.component';
import { ParametrizacionComponent } from './parametrizacion/parametrizacion.component';
import { ModuloEspecialidadesComponent } from './modulo-especialidades/modulo-especialidades.component';
import { DesistimientoVoluntarioComponent } from './desistimiento-voluntario/desistimiento-voluntario.component';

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
      { path: 'parametrizacion', component: ParametrizacionComponent },
      { path: 'modulo-especialidades', component: ModuloEspecialidadesComponent },
      { path: 'desistimiento-voluntario', component: DesistimientoVoluntarioComponent },
      {
        path: 'parametros-filtros',
        component: ParametersAllComponent,
      },
      {
        path: 'parametros-filtros-autorizacion',
        component: ParametersAllAutorizacionComponent,
      },
      {
        path: 'parametros-tarifas',
        component: ParametersTarifasComponent,
      },
      {
        path: 'parametros-por-dias',
        component: ParamterspordiasComponent,
      },
      {
        path: 'parametros-matrices/:idParametro',
        component: ParametersArraysComponent,
      },
      {
        path: 'parametros-componentes/:idParametro/:idParametroMatriz',
        component: ParametersComponentsComponent,
      },
      {
        path: 'parametros-actividades/:idParametro/:idParametroMatriz/:idParametroComponente',
        component: ParametersActivitiesComponent,
      },
      {
        path: 'parametros-actividades-autorizacion/:idParametro/:idParametroMatriz/:idParametroComponente',
        component: ParametersActividadesAutorizacionComponent,
      },
      {
        path: 'parametros-tipofuentemovil/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad',
        component: ParametersTipofuentemovilComponent,
      },
      {
        path: 'parametros-grupos/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad',
        component: ParametersGroupsComponent,
      },
      {
        path: 'parametros-variables/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo',
        component: ParametersVariableComponent,
      },
      {
        path: 'parametros-metodo-autorizacion/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo',
        component: ParametersMetodosAutorizacionComponent,
      },
      {
        path: 'parametros-tecnica/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo/:idParametroVariable',
        component: ParametersTechnicalComponent,
      },
      {
        path: 'parametros-metodo/:idParametro/:idParametroMatriz/:idParametroComponente/:idParametroActividad/:idParametroGrupo/:idParametroVariable/:idParametroTecnica',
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
