import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ForbiddenComponent } from './components/forbidden/forbidden.component';
import { AuthGuardIsAdmin } from './utils/guard/guard.isadmin/admin.guard';
import { AuthGuard } from './utils/guard/authGuard/auth.guard';
import { OuthGuard } from './utils/guard/outhGuard/outh.guard';
import { OecGuard } from './utils/guard/authGuard copy/oec.guard.spec';
import { UpdatepasswordComponent } from './components/updatepassword/updatepassword.component';
import { VerCotizadorComponent } from './components/notRollAsigg/ver-cotizador/ver-cotizador.component';
import { MiperfilComponent } from './components/miperfil/miperfil.component';

const routes: Routes = [
  { path: '', redirectTo: 'auth', pathMatch: 'full' },
  {
    path: 'dashboardOEC',
    canActivate: [AuthGuard],
    data: { origin: 'indashboard' },
    loadChildren: () =>
      import('./components/dashboardOEC/dashboardOec.module').then(
        (m) => m.dashboardOecModule
      ),
  },
  {
    path: 'auth',
    canActivate: [OuthGuard],
    data: { origin: 'outdashboard' },
    loadChildren: () =>
      import('./components/auth/auth.module').then((m) => m.AuthModule),
  },
  {
    path: 'admin',
    canActivate: [AuthGuardIsAdmin],
    loadChildren: () =>
      import('./components/admin/admin.module').then((m) => m.AdminModule),
  },
  {
    path: 'dashboard',
    canActivate: [AuthGuard],
    data: { origin: 'indashboard' },
    loadChildren: () =>
      import('./components/dashboard/dashboard.module').then(
        (m) => m.DashboardModule
      ),
  },
  {
    path: 'updatePassword',
    component: UpdatepasswordComponent,
  },
  {
    path: 'cotizador',
    component: VerCotizadorComponent,
  },
  {
    path: 'miperfil',
    component: MiperfilComponent,
  },
  {
    path: '**',
    component: ForbiddenComponent,
  },

  //{ path: 'dashboard', component: DashboardComponent },
  // Otras rutas de tu aplicación
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { useHash: true })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
