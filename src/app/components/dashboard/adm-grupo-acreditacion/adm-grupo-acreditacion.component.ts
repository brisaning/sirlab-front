import { Component, ViewChild } from '@angular/core';
import { GrupoAcreditacion } from 'src/app/models/parameters';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';

const ELEMENT_DATA: GrupoAcreditacion[] = [];

@Component({
  selector: 'app-adm-grupo-acreditacion',
  templateUrl: './adm-grupo-acreditacion.component.html',
  styleUrls: ['./adm-grupo-acreditacion.component.scss']
})
export class AdmGrupoAcreditacionComponent {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  headers: headerTable[] = [
    { name: 'NO. CONTRATO', descripcion: 'noContrato' },
    { name: 'FECHA INICIO', descripcion: 'fechaInicio' },
    { name: 'NOMBRES', descripcion: 'nombres' },
    { name: 'APELLIDOS', descripcion: 'apellidos' }
  ];

  actions: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'edit', id: 2 }, { icon: 'lock', id: 5 }];

  table = ELEMENT_DATA;

  onSearch() {
  }

  handleAction(event: any) {
  }
}
