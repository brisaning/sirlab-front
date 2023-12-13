import { Component, ViewChild, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { ParametroAcreditacion, ApiResponseAcreditacion } from '../../../models/parameters';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';



const ELEMENT_DATA: ParametroAcreditacion[] = [];

@Component({
  selector: 'app-gestiondoc',
  templateUrl: './gestiondoc.component.html',
  styleUrls: ['./gestiondoc.component.scss'],
})
export class GestiondocComponent {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalObs', { static: true })
  modalObsTemplate!: TemplateRef<any>;

  @ViewChild('modalFile', { static: true })
  modalFileTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  headers: headerTable[] = [
    { name: 'NO. SOLICITUD', descripcion: 'solicitud' },
    { name: 'FECHA DE ENVIO', descripcion: 'envio' },
    { name: 'NOMBRE ENTIDAD', descripcion: 'entidad' },
    { name: 'TIPO TRAMITE', descripcion: 'tramite' },
    { name: 'TIPO SOLICITUD', descripcion: 'tsolicitud' },
    { name: 'ESTADO', descripcion: 'estado' },
    { name: 'EVALUADORES', descripcion: 'eval' },
    { name: 'FECHA LIMITE', descripcion: 'limit' },
  ];

  headersVars: headerTable[] = [
    { name: 'VARIABLES', descripcion: 'solicitud' },
    { name: 'TIPO DE RESPONSABLE', descripcion: 'envio' },
    { name: 'RESPONSABLE', descripcion: 'entidad' }
  ];

  actions: actionTable[] = [{ icon: 'check_circle', id: 1 }];
  actions2: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'delete', id: 3 }];

  solicitud = ELEMENT_DATA;

  constructor(
    private dialogService: DialogService
  ) { }

  handleAction(event: any) {
    if (Action.create === event.action) {
      console.log('add');
    }
    if (Action.delete === event.action) {
      console.log('elim');
    }
  }

  openModalCalendar() {
    this.openDialogWithTemplate(this.modalTemplate, '504px', '424px');
  }

  openModalObs() {
    this.openDialogWithTemplate(this.modalObsTemplate, '504px', '401px');
  }

  openModalLoadFiles() {
    this.openDialogWithTemplate(this.modalFileTemplate, '504px', '424px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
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
