import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { GestiondocComponent } from './gestionDoc/gestiondoc.component';
import { MaterialModule } from 'src/app/material.module';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatIconModule } from '@angular/material/icon';
import { ReactiveFormsModule } from '@angular/forms';
import {MatRadioModule} from '@angular/material/radio';
import { MatMomentDateModule, MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import * as _moment from 'moment';
import { AgendaComponent } from './agenda/agenda.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { AdmGrupoAcreditacionComponent } from './adm-grupo-acreditacion/adm-grupo-acreditacion.component';
import { CustomDateFormatPipe } from 'src/app/utils/date-format.pipe';
import { dashboardOecModule } from "../dashboardOEC/dashboardOec.module";

const moment = _moment;

// Configura el formato de fecha deseado
export const MY_FORMATS = {
  parse: {
    dateInput: 'DD-MM-YYYY',
  },
  display: {
    dateInput: 'DD-MM-YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'DD-MM-YYYY',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@NgModule({
    declarations: [DashboardComponent, GestiondocComponent, AgendaComponent, AdmGrupoAcreditacionComponent, CustomDateFormatPipe],
    providers: [
        // Configura los proveedores para el formato de fecha
        { provide: MAT_DATE_LOCALE, useValue: 'es-ES' },
        {
            provide: DateAdapter,
            useClass: MomentDateAdapter,
            deps: [MAT_DATE_LOCALE],
        },
        { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },
    ],
    imports: [
        CommonModule,
        FormsModule,
        DashboardRoutingModule,
        MaterialModule,
        LayoutsModule,
        SharedModule,
        MatIconModule,
        ReactiveFormsModule,
        MatRadioModule,
        MatMomentDateModule,
        FullCalendarModule,
        dashboardOecModule
    ]
})
export class DashboardModule { }
