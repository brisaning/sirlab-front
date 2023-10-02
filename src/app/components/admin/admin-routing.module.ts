import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { ModulesComponent } from './modules/modules.component';
import { ParametricComponent } from './parametric/parametric.component';
import { PermissionsComponent } from './permissions/permissions.component';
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
      { path: 'parametrics', component: ParametricComponent },
      { path: 'permissions', component: PermissionsComponent },
      { path: 'roles', component: RolesComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule { }
