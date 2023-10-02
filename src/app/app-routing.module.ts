import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForbiddenComponent } from './components/landing/forbidden/forbidden.component';
import { AuthGuardIsAdmin } from './utils/guard/guard.isadmin/admin.guard';
import { AuthGuard } from './utils/guard/guard.loggedin/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/Langing',
     pathMatch: 'full'
    },
  {
    path: 'auth',
    canActivate: [AuthGuard],
    data: { origin: 'outdashboard' },
    loadChildren: () => import('./components/auth/auth.module').then(m => m.AuthModule)
  },
  {
    path: 'admin',
    canActivate: [AuthGuardIsAdmin],
    loadChildren: () => import('./components/admin/admin.module').then(m => m.AdminModule)
  },
  {
    path: 'Langing',
    loadChildren: () => import('./components/landing/landing.module').then(m => m.LandingModule)
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    data: { origin: 'indashboard' },
    loadChildren: () => import('./components/dashboard/dashboard.module').then(m => m.DashboardModule)
  },
  {
    path: '**',
    component: ForbiddenComponent
  },

  //{ path: 'dashboard', component: DashboardComponent },
  // Otras rutas de tu aplicación
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
