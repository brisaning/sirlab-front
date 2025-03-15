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
import { LandingComponent } from './landing/landing/landing.component';
import { AcreditacionComponent } from './acreditacion/acreditacion.component';
import { AutorizacionComponent } from './autorizacion/autorizacion.component';
import { ConsultasComponent } from './consultas/consultas.component';
import { DecimalPipe, NgFor } from '@angular/common';
import { PqrsComponent } from './pqrs/pqrs.component';
import { RepresentanteLegalComponent } from './forms/representante-legal/representante-legal.component';
import { TalentoHumanoComponent } from './forms/talento-humano/talento-humano.component';
import { PrevencionConflictosInteresComponent } from './forms/prevencion-conflictos-interes/prevencion-conflictos-interes.component';
import { MatricesInscripciondeVariablesComponent } from './forms/matrices-inscripcionde-variables/matrices-inscripcionde-variables.component';
import { IdentificacionOrganimoComponent } from './forms/identificacion-organimo/identificacion-organimo.component';
import { FirmayEnvioComponent } from './forms/firmay-envio/firmay-envio.component';
import { AlcanceComponent } from './forms/alcance/alcance.component';
import { VariablesAsociadasComponent } from './forms/variables-asociadas/variables-asociadas.component';
import { InformacionActividadesComponent } from './forms/informacion-actividades/informacion-actividades.component';
import { MiorganizacionComponent } from './miorganizacion/miorganizacion.component';
import { ConsultarComponent } from './miorganizacion/consultar/consultar.component';
import { ConsultarAcreditacionComponent } from './acreditacion/consultar/consultar-acreditacion.component';
import { ConsultarAutorizacionComponent } from './autorizacion/consultar/consultar-autorizacion.component';
import { ResolverAclaracionesComponent } from './forms/Resolver-reclamaciones/resolver-aclaraciones.component';
import { OnlyDigitDirective } from 'src/app/diectives/only-digit.directive';

@NgModule({
  declarations: [
    dashboardOecComponent,
    ForbiddenComponent,
    SimulatorComponent,
    LandingComponent,
    AcreditacionComponent,
    AutorizacionComponent,
    ConsultasComponent,
    PqrsComponent,
    RepresentanteLegalComponent,
    TalentoHumanoComponent,
    PrevencionConflictosInteresComponent,
    MatricesInscripciondeVariablesComponent,
    IdentificacionOrganimoComponent,
    FirmayEnvioComponent,
    AlcanceComponent,
    VariablesAsociadasComponent,
    InformacionActividadesComponent,
    MiorganizacionComponent,
    ConsultarComponent,
    ConsultarAcreditacionComponent,
    ConsultarAutorizacionComponent,
    ResolverAclaracionesComponent,
    OnlyDigitDirective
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
    SharedModule
  ],
  exports: [
    SimulatorComponent,
    MiorganizacionComponent,
    ConsultarComponent,
    ConsultarAcreditacionComponent,
    ConsultarAutorizacionComponent
  ]
})
export class dashboardOecModule { }
