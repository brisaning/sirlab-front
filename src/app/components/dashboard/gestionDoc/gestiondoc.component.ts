import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { ShowTable, ApiResponse } from '../../../models/parameters';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';

const ELEMENT_DATA: ShowTable[] = [];

@Component({
  selector: 'app-gestiondoc',
  templateUrl: './gestiondoc.component.html',
  styleUrls: ['./gestiondoc.component.scss'],
})
export class GestiondocComponent {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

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

  actions: actionTable[] = [{ icon: 'check_circle', id: 1 }];

  solicitud = ELEMENT_DATA;

  handleAction(event: any) {
    if (Action.create === event.action) {
      console.log('add');
    }
    if (Action.delete === event.action) {
      console.log('elim');
    }
  }
}
