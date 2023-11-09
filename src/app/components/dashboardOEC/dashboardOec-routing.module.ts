import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SimulatorComponent } from './simulator/simulator.component';
import { dashboardOecComponent } from './dashboardOec.component';
import { QuejasComponent } from './quejas/quejas.component';

const routes: Routes = [
  { path: '', component: dashboardOecComponent },
  { path: 'simulator', component: SimulatorComponent },
  { path: 'quejas', component: QuejasComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class dashboardOecRoutingModule {}
