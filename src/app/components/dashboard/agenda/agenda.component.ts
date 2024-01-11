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

@Component({
  selector: 'app-agenda',
  templateUrl: './agenda.component.html',
  styleUrls: ['./agenda.component.scss'],
})
export class AgendaComponent {

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalAgenda', { static: true })
  modalAgendaTemplate!: TemplateRef<any>;

  @ViewChild('modalObs', { static: true })
  modalObsTemplate!: TemplateRef<any>;

  @ViewChild('modalFile', { static: true })
  modalFileTemplate!: TemplateRef<any>;

  @ViewChild('modalDiasAdic', { static: true })
  modalDiasAdicTemplate!: TemplateRef<any>;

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
  
  openModalObs() {
    this.openDialogWithTemplate(this.modalObsTemplate, '401px', '504px');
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
