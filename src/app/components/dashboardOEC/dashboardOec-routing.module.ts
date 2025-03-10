import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SimulatorComponent } from './simulator/simulator.component';
import { dashboardOecComponent } from './dashboardOec.component';
import { LandingComponent } from './landing/landing/landing.component';
import { AcreditacionComponent } from './acreditacion/acreditacion.component';
import { AutorizacionComponent } from './autorizacion/autorizacion.component';
import { ConsultasComponent } from './consultas/consultas.component';
import { PqrsComponent } from './pqrs/pqrs.component';
import { NormativasAcreditacionComponent } from './normativas-acreditacion/normativas-acreditacion.component';
import { NormativasAutorizacionComponent } from './normativas-autorizacion/normativas-autorizacion.component';
import { MiorganizacionComponent } from './miorganizacion/miorganizacion.component';
import { ResolverReclamacionesComponent } from './forms/Resolver-reclamaciones/resolver-reclamaciones.component';

const routes: Routes = [
  {
    path: '',
    component: dashboardOecComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'simulator', component: SimulatorComponent },
      { path: 'pqrs', component: PqrsComponent },
      { path: 'acreditacion/:origen/:idSolicitud', component: AcreditacionComponent },
      { path: 'autorizacion/:0rigen/:idSolicitud', component: AutorizacionComponent },
      { path: 'consultas', component: ConsultasComponent },
      { path: 'normativa-acreditacion', component: NormativasAcreditacionComponent },
      { path: 'normativa-autorizacion', component: NormativasAutorizacionComponent },
      { path: 'miorganizacion', component: MiorganizacionComponent },
      { path: 'resolver-reclamaciones/:id', component: ResolverReclamacionesComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class dashboardOecRoutingModule {}
