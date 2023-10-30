import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { ParametersComponent } from './parameters/parameters.component';
import { ParametersArraysComponent } from './parameters-arrays/parameters-arrays.component';
import { ParametersComponentsComponent } from './parameters-components/parameters-components.component';
import { ParametersActivitiesComponent } from './parameters-activities/parameters-activities.component';
import { ParametersGroupsComponent } from './parameters-groups/parameters-groups.component';

const routes: Routes = [
  { path: '', component: DashboardComponent },
  { path: 'parametros', component: ParametersComponent },
  { path: 'parametros-matrices', component: ParametersArraysComponent },
  {
    path: 'parametros-componentes/:idParametroMatriz',
    component: ParametersComponentsComponent,
  },
  {
    path: 'parametros-actividades/:idParametroComponente',
    component: ParametersActivitiesComponent,
  },
  {
    path: 'parametros-grupos/:idParametroActividad',
    component: ParametersGroupsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule {}
