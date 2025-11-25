import { ChangeDetectorRef, Component, Input, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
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
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ActivatedRoute } from '@angular/router';
import { authsState } from 'src/app/state/auth/auth.state';
import { Store } from '@ngxs/store';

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

  @Input()
  tipoSolicitud!: number;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modalCantidad', { static: true })
  modalCantidadTemplate!: TemplateRef<any>;


  inscripcionVariablesForm: FormGroup;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  disable = 2;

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
    { name: 'EQUIPOS', descripcion: 'equipos' },
    { name: 'TIPO SOLICITUD', descripcion: 'tipoSolicitud' }    
  ];

  parameters = ELEMENT_DATA;
  parametersAdd = ELEMENT_DATA;
  elementsSolicitud: any = [];
  elementSolicitud!: any;
  selectedLocation = '';
  actions: actionTable[] = [{ icon: 'add_circle', id: 1, msg: 'Añadir' }];
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3, msg: 'Eliminar' }];
  name: string = '';
  descr: string = '';

  isLoading: boolean = false;
  origen: any;

  isAuthenticated = this.store.selectSnapshot(authsState);
  IdUsuario = '';

  selectedOptionTipoSolicitud: string = '';
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showTableMatrizAdd: boolean = false;
  showTablesAcred: boolean = false;
  selectedOptionTipoCotizacion: string = '';

  options_tipo_solicitud: any[] = [
    { value: '1', label: 'Acreditación' },
    { value: '2', label: 'Autorización' },
  ];

  constructor(
    private parametersService: ParametersService,
    private snackbarService: SnackbarService,
    private dialogService: DialogService,
    private dataService: DataService,
    private store: Store,
    private fb: FormBuilder,
    private solicitudesSrv: SolicitudesService,
    private routeActive: ActivatedRoute
  ) {
    this.inscripcionVariablesForm = this.fb.group({
      tipoSolicitud: ['', [Validators.required]],
      versionMetodo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      interTrabajo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(20)]],
      cantidadEquipos: [1]
    });
  }

  ngOnInit() {
    this.solicitudesSrv.setFormValidity(false);
    this.getParameters();
    this.getDataSolicitud();
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen = params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.solicitudesSrv.setbtnFInalPaso1(false);
        this.solicitudesSrv.setFormValidity(false);
      }
    });
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 4) {
        this.solicitudesSrv.setStepFinish(4);
      }
    });
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
    this.solicitudesSrv.setFormValidity(false);
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.dataService.getSharedData()
      .subscribe(data => {
        if (data != null) {
          this.parameters = data;
        }
      });
  }

  getParameters() {
    this.parametersService
      .getAllParametros()
      .subscribe((response: ApiResponseAcreditacion) => {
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
              idTipoSolicitud: this.tipoSolicitud,
              intervaloTrabajo: element.intervaloTrabajo,
              versionMetodo: element.versionMetodo,
              tipoSolicitud: this.tipoSolicitud == 1 ? 'Acreditación' : 'Autorización',
              equivalencia: element.equivalencia
            };
          });
          this.isLoading = true;
        }
      });
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .GetMatrizLaboratorio(isSol, 1)
      .subscribe((data: any) => {
        if (data !== undefined) {
          if (data.result.length > 0) {
            this.elementsSolicitud = data.result.map((variable: any) => ({
              ...variable,
              tipoSolicitud: this.tipoSolicitud == 1 ? 'Acreditación' : 'Autorización'
            }));
          } else {
            this.elementsSolicitud = [];
          }

        }
      });
  }

  onOptionTipoCotizacionChange() {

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
      });
  }

  showModal(element: any) {
    this.elementSolicitud = element.element;
    this.openDialogWithTemplate(this.modalCantidadTemplate, '430px', '420px');
  }

  addElements() {
    this.inscripcionVariablesForm.markAllAsTouched();
    this.inscripcionVariablesForm.updateValueAndValidity();

    if (this.inscripcionVariablesForm.invalid) return;

    const variableForm = this.inscripcionVariablesForm.value;
    if (this.elementSolicitud.calculoMetodo == true) {
      this.elementSolicitud.equiposMetodo = variableForm.cantidadEquipos;
    }
    this.elementSolicitud.verMetodo = variableForm.versionMetodo;
    this.elementSolicitud.versionMetodo = variableForm.versionMetodo;
    this.elementSolicitud.interTrabajo = variableForm.interTrabajo;
    this.elementSolicitud.intervaloTrabajo = variableForm.interTrabajo;
    this.elementSolicitud.idTipoSolicitud = this.tipoSolicitud;
    this.elementSolicitud.tipoSolicitud = this.tipoSolicitud == 1 ? 'Acreditación' : 'Autorización';
    this.elementSolicitud.index = this.elementsSolicitud.length + 1;
    this.elementsSolicitud.push(this.elementSolicitud);
    this.showTableMatrizAdd = true;
    this.elementSolicitud = null;
    this.inscripcionVariablesForm.reset();
    this.matDialogRef.close();
  }

  cancelVariableForm() {
    this.inscripcionVariablesForm.reset();
  }

  deleteItem(item: any) {
    let index = item.index - 1;
    this.elementsSolicitud.splice(index, 1);
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width,
      true
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  // Método para insertar matriz
  InsertMatriz() {
    const datos = {
      idSolicitud: this.idSolicitud,
      IdTipoSolicitud: this.tipoSolicitud,
      usuarioCreacion: this.IdUsuario.toString(),
      detalle: this.elementsSolicitud,
    }

    this.solicitudesSrv
      .InsertMatriz(datos)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Datos guardados correctamente', 'Correcto', 'success');
          this.solicitudesSrv.setCurrentStep(5);
        } else {
          this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
        }
      });
  }

  guardar() {
    this.InsertMatriz();
  }

  atras() {
    this.solicitudesSrv.setCurrentStep(3);
  }
}
