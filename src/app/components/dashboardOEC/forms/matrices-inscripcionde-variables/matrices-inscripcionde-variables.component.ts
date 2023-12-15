import { ChangeDetectorRef, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { actionTable, headerTable } from 'src/app/core/models/general.model';
import { Actividades, ApiResponseAcreditacion, Detalle, ParametroAcreditacion } from 'src/app/models/parameters';
import { DataService } from 'src/app/services/common/data.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from 'src/app/core/const/action';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

const ELEMENT_DATA: ParametroAcreditacion[] = [];
const ELEMENT_DATA_SOLICITUD: Detalle[] = [];

@Component({
  selector: 'app-matrices-inscripcionde-variables',
  templateUrl: './matrices-inscripcionde-variables.component.html',
  styleUrls: ['./matrices-inscripcionde-variables.component.scss']
})
export class MatricesInscripciondeVariablesComponent {

  @Input()
  idSolicitud!: string;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modalCantidad', { static: true })
  modalCantidadTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;


  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
  ];

  headersAdd: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'ACTIVIDAD', descripcion: 'actividad' },
    { name: 'GRUPO', descripcion: 'grupo' },
    { name: 'VARIABLE', descripcion: 'variable' },
    { name: 'TÉCNICA', descripcion: 'tecnica' },
    { name: 'MÉTODO', descripcion: 'metodo' },
    { name: 'VERSIÓN MÉTODO', descripcion: 'versionMetodo' },
    { name: 'INTERVALO DE TRABAJO', descripcion: 'intervaloTrabajo' },
  ];

  parameters = ELEMENT_DATA;
  parametersAdd = ELEMENT_DATA;
  elementsSolicitud = ELEMENT_DATA_SOLICITUD;
  elementSolicitud!: any;
  selectedLocation = '';
  actions: actionTable[] = [{ icon: 'add_circle', id: 1 }];
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3 }];
  name: string = '';
  descr: string = '';
  verMetodo: string = '';
  interTrabajo: string = '';
  isLoading: boolean = false;


  constructor(
    private parametersService: ParametersService,
    private simulatorService: SimulatorService,
    private dialogService: DialogService,
    private dataService: DataService,
    private solicitudesService: SolicitudesService
  ) { }

  ngOnInit() {
    this.getParameters();
  }

  getParameters() {
    this.parametersService
      .getAllParametros()
      .subscribe((response: ApiResponseAcreditacion) => {
        console.log(response.result.items);
        if (response.result.items) {
          this.parameters = response.result.items.map((element) => {
            return {
              idParametrosAcreditacion: element.idParametrosAcreditacion,
              idMatriz: element.idMatriz,
              matrizDescripcion: element.matrizDescripcion,
              idComponente: element.idComponente,
              componenteDescripcion: element.componenteDescripcion,
              idActividad: element.idActividad,
              actividadDescripcion: element.actividadDescripcion,
              idGrupo: element.idGrupo,
              grupoDescripcion: element.grupoDescripcion,
              idVariable: element.idVariable,
              variableDescripcion: element.variableDescripcion,
              idTecnica: element.idTecnica,
              tecnicaDescripcion: element.tecnicaDescripcion,
              idMetodo: element.idMetodo,
              metodoDescripcion: element.metodoDescripcion,
              tipoLugar: this.selectedLocation,
              idTipoSolicitud: element.idTecnica,
              intervaloTrabajo: element.intervaloTrabajo,
              versionMetodo: element.versionMetodo
            };
          });
          this.isLoading = true;
        }
      });
  }

  selectedOptionTipoSolicitud: string = '';
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showTableMatrizAdd: boolean = false;
  showTablesAcred: boolean = false;
  selectedOptionTipoCotizacion: string = '';

  options_tipo_solicitud: any[] = [
    { value: 'option1', label: 'Acreditación' },
    { value: 'option2', label: 'Autorización' },
  ];

  onOptionTipoCotizacionChange() {

    console.log(this.selectedOptionTipoSolicitud);
    this.getParameters();
    this.showCotizador = false;
    this.showTablesAcred = false;
    this.showTableMatriz = true;
    this.showFondo = false;
  }


  handleAction(event: any) {
    if (Action.create === event.action) {
      this.parametersAdd.push(event.element);
      this.showTableMatrizAdd = true;
      console.log(this.parametersAdd);

      this.tableComp.cargeData();
    }
    if (Action.delete === event.action) {
      this.parametersAdd = this.parametersAdd.filter(e => e != event.element);
    }
  }

  openDialogCustom(name: string, descr: string) {
    this.dialogService
      .openDialog({
        title: name,
        content: descr,
      })
      .afterClosed()
      .subscribe((res) => {
        //console.log(res);
      });
  }

  showModal(e: any) {
    this.elementSolicitud = e.element;
    console.log(this.elementSolicitud);
    this.openDialogWithTemplate(this.modalCantidadTemplate, '416px', '420px');
  }

  addElements() {
    this.elementSolicitud.verMetodo = this.verMetodo;
    this.elementSolicitud.interTrabajo = this.interTrabajo;
    this.elementsSolicitud.push(this.elementSolicitud);
    this.showTableMatrizAdd = true;
    this.elementSolicitud = null;
  }

  deleteItem(item: any) {
    this.parametersAdd = this.parametersAdd.filter(e => e != item);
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

  // Método para insertar matriz
  InsertMatriz() {
    const datos = {
      idSolicitud: 1,
      idOrganizacion: 5,
      IdTipoSolicitud: 1,
      detalle: this.elementsSolicitud,
    }
    this.solicitudesService.InsertMatriz(datos).subscribe(
      (respuesta: any) => {
        console.log('Solicitud POST exitosa', respuesta);
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

}
