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
import { CalendarComponent } from 'src/app/shared/calendar/calendar.component';
import { CalendarOptions } from '@fullcalendar/core'; // useful for typechecking
import dayGridPlugin from '@fullcalendar/daygrid';

export interface Tile {
  color: string;
  cols: number;
  rows: number;
  text: string;
}

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.component.html',
  styleUrls: ['./agenda.component.scss'],
})
export class AgendaComponent {
  selected!: Date | null;

  calendarOptions: CalendarOptions = {
    plugins: [dayGridPlugin],
    initialView: 'dayGridMonth',
    weekends: false,
    events: [
      { title: 'Meeting', start: new Date() }
    ]
  };

  @ViewChild(CalendarComponent)
  calendarComp!: CalendarComponent;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private dialogService: DialogService,
    private store: Store,
    private generalHttpService: GeneralhttpService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit() {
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
}
