import { Component, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';
import { responseDate } from 'src/app/core/models/admin.model';
import { DocManagementService } from 'src/app/services/docManagement/docManagement.service';
import { CalendarComponent } from 'src/app/shared/calendar/calendar.component';
import { CalendarOptions } from '@fullcalendar/core'; // useful for typechecking
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

// Importa el idioma español
import esLocale from '@fullcalendar/core/locales/es';

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.component.html',
  styleUrls: ['./agenda.component.scss'],
})
export class AgendaComponent {
  selected!: Date | null;
  agendaLider: any[] = [];
  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
    initialView: 'dayGridMonth',
    weekends: true,
    events: '',
    locale: esLocale
  };

  idOrganizacion = 0;
  idExperto = 0;

  events: string[] = [];
  options_oec: any[] = [];
  options_lider: any[] = [];

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild(CalendarComponent)
  calendarComp!: CalendarComponent;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  calendarApi: any;

  headers: headerTable[] = [
    { name: 'Fecha', descripcion: 'fecha' }
  ];

  actions: actionTable[] = [{ icon: 'edit', id: 2, msg: 'Editar' }, { icon: 'delete', id: 3, msg: 'Eliminar' }];

  diasNoAsignTable: string[] = [];
  fecha = '';

  constructor(
    private dialogService: DialogService,
    private docManagementService: DocManagementService,
  ) {
  }

  handleCalendarInit(calendar: any) {
    this.calendarApi = calendar;
  }

  ngOnInit(): void {
    this.getOEC();
    this.getLider();
  }

  getOEC() {
    this.docManagementService.getAllOrganizaciones()
      .subscribe((response: any) => {
        if (response) {
          this.options_oec = response.result;
        }
      });
  }

  getLider() {
    this.docManagementService.getAllLider()
      .subscribe((response: any) => {
        if (response) {
          this.options_lider = response.result;
        }
      });
  }

  getAgenda() {
    this.agendaLider = [];
    const data = { fecha: this.selected?.toISOString(), oec: this.idOrganizacion, lider: this.idExperto }
    this.docManagementService.getAgenda(data)
      .subscribe((response: any) => {
        for (let i = 0; i < response.result.length; i++) {
          this.agendaLider.push({ title: `Visita: ${response.result[i].oec}`, start: new Date(response.result[i].fdesde) })
        }
        this.calendarOptions.events = this.agendaLider;
      },
        (error) => {
          console.error('Error en la solicitud POST', error);
        }
      );
  }

  openModal() {
    this.openDialogWithTemplate(this.modalTemplate, '662px', '920px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '424px',
    width = '504px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
      //  console.log(res);
    });
  }

  addEvent(event: MatDatepickerInputEvent<Date>) {
    this.diasNoAsignTable.push(`${event.value}`);
    console.log(this.diasNoAsignTable);
  }

  handleAction(e: any) { }
}