import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { GestiondocComponent } from './gestionDoc/gestiondoc.component';
import { AgendaComponent } from './agenda/agenda.component';
import { AdmGrupoAcreditacionComponent } from './adm-grupo-acreditacion/adm-grupo-acreditacion.component';

const routes: Routes = [
  {
    path: '',
    component: DashboardComponent,
    children: [
      { path: '', component: GestiondocComponent },
      { path: 'gestion-documental', component: GestiondocComponent },
      { path: 'agenda', component: AgendaComponent },
      { path: 'adm-grupo-acreditacion', component: AdmGrupoAcreditacionComponent }
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class DashboardRoutingModule { }
