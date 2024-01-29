import { Component, TemplateRef, ViewChild } from '@angular/core';
import { GrupoAcreditacion } from 'src/app/models/parameters';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { Action } from 'src/app/core/const/action';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';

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

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalAddPerfil', { static: true })
  modalAddPerfilTemplate!: TemplateRef<any>;

  @ViewChild('modalAddCapacidades', { static: true })
  modalAddCapacidadesTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  headers: headerTable[] = [
    { name: 'NO. CONTRATO', descripcion: 'noContrato' },
    { name: 'FECHA INICIO', descripcion: 'fechaInicio' },
    { name: 'NOMBRES', descripcion: 'nombres' },
    { name: 'APELLIDOS', descripcion: 'apellidos' }
  ];

  headersPerfilProf: headerTable[] = [
    { name: 'TITULO', descripcion: 'titulo' },
    { name: 'AÑO', descripcion: 'anio' }
  ];

  headersCapacidades: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'VARIABLE', descripcion: 'variables' }
  ];

  actions: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'edit', id: 2 }, { icon: 'lock', id: 5 }];

  actionsPerfilProf: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'delete', id: 3 }];

  actionsCapacidades: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'lock', id: 5 }];

  table = ELEMENT_DATA;

  constructor(
    private dialogService: DialogService
  ) {
  }

  onSearch() {
  }

  handleAction(event: any) {
  }

  addEvent(event: MatDatepickerInputEvent<Date>) {
    console.log(event);
  }

  openModalAddAc() {
    this.openDialogWithTemplate(this.modalTemplate, '1260px', '756px');
  }

  openModalAddPerfil() {
    this.openDialogWithTemplate(this.modalAddPerfilTemplate, '513px', '560px');
  }

  openModalAddCapacidades() {
    this.openDialogWithTemplate(this.modalAddCapacidadesTemplate, '690px', '573px');
  }

  resetSearch() {
    this.searchTerm = '';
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
