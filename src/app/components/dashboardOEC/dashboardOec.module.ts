import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from 'src/app/material.module';
import { dashboardOecRoutingModule } from './dashboardOec-routing.module';
import { dashboardOecComponent } from './dashboardOec.component';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { ForbiddenComponent } from '../forbidden/forbidden.component';
import { SimulatorComponent } from './simulator/simulator.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { QuejasComponent } from './quejas/quejas.component';
import { LandingComponent } from './landing/landing/landing.component';
import { AcreditacionComponent } from './acreditacion/acreditacion.component';
import { AutorizacionComponent } from './autorizacion/autorizacion.component';
import { ConsultasComponent } from './consultas/consultas.component';
import { DecimalPipe, NgFor } from '@angular/common';
@NgModule({
  declarations: [
    dashboardOecComponent,
    ForbiddenComponent,
    SimulatorComponent,
    QuejasComponent,
    LandingComponent,
    AcreditacionComponent,
    AutorizacionComponent,
    ConsultasComponent
  ],
  imports: [
    CommonModule,
    MaterialModule,
    DecimalPipe,
    NgFor,
    dashboardOecRoutingModule,
    LayoutsModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
  ],
})
export class dashboardOecModule {}
