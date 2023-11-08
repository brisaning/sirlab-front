import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ModulesComponent } from './modules/modules.component';
import { PermissionsComponent } from './permissions/permissions.component';
import { ParametersComponent } from './parameters/parameters.component';
import { RolesComponent } from './roles/roles.component';
import { UsersComponent } from './users/users.component';
const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children : [
      { path: '', component: UsersComponent },
      { path: 'users', component: UsersComponent },
      { path: 'modules', component: ModulesComponent },
      { path: 'permissions', component: PermissionsComponent },
      { path: 'roles', component: RolesComponent },
      { path: 'parametros', component: ParametersComponent },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule { }
