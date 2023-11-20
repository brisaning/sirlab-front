import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SimulatorComponent } from './simulator/simulator.component';
import { dashboardOecComponent } from './dashboardOec.component';
import { QuejasComponent } from './quejas/quejas.component';
import { LandingComponent } from './landing/landing/landing.component';


const routes: Routes = [
  {
    path: '',
    component: dashboardOecComponent,
    children: [
      { path: '', component: LandingComponent },
      { path: 'simulator', component: SimulatorComponent },
      { path: 'quejas', component: QuejasComponent },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class dashboardOecRoutingModule {}
