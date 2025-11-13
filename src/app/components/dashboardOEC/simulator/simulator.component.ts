import { Component, ViewChild, OnInit, TemplateRef } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Action } from './../../../core/const/action';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import {
  ParametroAcreditacion,
  Equipos,
  Actividades,
  ApiResponseAcreditacion,
  ApiResponseAutorizacion,
} from '../../../models/parameters';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { DataService } from 'src/app/services/common/data.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { FiltersComponent } from 'src/app/shared/filters/filters.component';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

const ELEMENT_DATA: ParametroAcreditacion[] = [];
const ELEMENT_DATA_AUT: Equipos[] = [];
const ELEMENT_DATA_AUT2: Actividades[] = [];

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.scss'],
})
export class SimulatorComponent implements OnInit {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild(FiltersComponent)
  filterComp!: FiltersComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalRadioCero', { static: true })
  modalRadioCeroTemplate!: TemplateRef<any>;

  @ViewChild('modalCantidad', { static: true })
  modalCantidadTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  days = new FormControl('', Validators.required);
  selectedLocation = '';
  msnErrorDays = '';
  parameters = ELEMENT_DATA;
  parametersAdd = ELEMENT_DATA;
  parametersAut = ELEMENT_DATA_AUT;
  parametersAut2 = ELEMENT_DATA_AUT2;
  elementEquipo!: any;
  elementsEquipos = ELEMENT_DATA_AUT;
  elementActividad = ELEMENT_DATA_AUT2;
  daysModalInSitu: number = 0;
  daysModalTotal: number = 0;
  cantParameters: number = 0;
  cantidadEquipos: number = 0;

  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
  ];

  headersAutorizacion: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'CLASE DE EQUIPO', descripcion: 'claseEquipo' },
    { name: 'TIPO DE FUENTE MÓVIL', descripcion: 'tipoFuente' },
    { name: 'MÉTODO', descripcion: 'metodo' },
  ];

  headersAutorizacionAdd: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'CLASE DE EQUIPO', descripcion: 'claseEquipo' },
    { name: 'TIPO DE FUENTE MÓVIL', descripcion: 'tipoFuente' },
    { name: 'MÉTODO', descripcion: 'metodo' },
    { name: 'EQUIPOS', descripcion: 'cantidad' },
  ];

  headersAutorizacion2: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'ACTIVIDAD REALIZADA', descripcion: 'actividad' },
  ];

  actions: actionTable[] = [{ icon: 'add_circle', id: 1, msg: 'Añadir' }];
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3, msg: 'Eliminar' }];
  receivedData: any;
  cost: number = 0;

  isLoading: boolean = false;
  selectedOptionTipoSolicitud: string = '';
  selectedOptionTipoCotizacion: string = '';
  showAviso: boolean = false;
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showTableMatrizAdd: boolean = false;
  showTablesAcred: boolean = false;
  idTipoOrganizacion: number = 0;
  allowAutoCostUpdate = false;

  options_tipo_solicitud: any[] = [
    { value: 'option1', label: 'Acreditación' },
    { value: 'option2', label: 'Autorización' },
  ];

  options_tipo_org: any[] = [];
  ciudadesRadioCero: { ciudad: string; departamento: string }[] = [];

  addMethod: boolean = false;
  matrizItem?: any;

  constructor(
    private parametersService: ParametersService,
    private simulatorService: SimulatorService,
    private dialogService: DialogService,
    private dataService: DataService,
    private snackbarService: SnackbarService,
  ) { }

  ngOnInit() {
    this.getAllTipoOrganizaciones();
    this.getCiudadesRadio();

    this.days.valueChanges.subscribe(() => {
      if (this.allowAutoCostUpdate) {
        this.updateCost();
      }
    });

    this.dataService.getSharedData().subscribe((data) => {
      if (data === '') {
        this.getParameters();
      }
      this.parameters = data;
    });
  }

  getErrorMessage() {
    return this.days.hasError('required') ? '¡Debes digitar un valor!' : '';
  }

  getAllTipoOrganizaciones() {
    this.simulatorService
      .getAllTipoOrganizaciones()
      .subscribe((response: any) => {
        if (response.result) {
          this.options_tipo_org = response.result;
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
              idTipoSolicitud: element.idTecnica,
              intervaloTrabajo: element.intervaloTrabajo,
              versionMetodo: element.versionMetodo,
              equivalencia: element.equivalencia,
              calculoMetodo: element.calculoMetodo,
              equiposMetodo: element.equiposMetodo
            };
          });
          this.isLoading = true;
        }
      });
  }

  getParametersAut() {
    this.simulatorService
      .getAllParametrosAutor(this.idTipoOrganizacion)
      .subscribe((response: ApiResponseAutorizacion) => {
        if (response.result.equipos) {
          this.parametersAut = response.result.equipos;
          this.parametersAut2 = response.result.actividades;
          this.isLoading = true;
        }
      });
  }

  getCiudadesRadio() {
    this.simulatorService.getCiudadesRadio().subscribe(
      (data) => {
        this.ciudadesRadioCero = data;
      },
      (error) => {
        console.error('Error al obtener las ciudades:', error);
      }
    );
  }

  onOptionTipoSolicitudChange(event: any) {
    this.days.reset();
    this.msnErrorDays = '';
    this.allowAutoCostUpdate = false;

    if (event !== 'option1' || event !== 'option2') {
      this.showFondo = true;
      this.showAviso = false;
      this.showCotizador = false;
      this.showTableMatriz = false;
    }
    this.selectedOptionTipoSolicitud = event;
    this.showAviso = true; // Mostrar el aviso cuando se cambia la opción
  }

  onOptionTipoCotizacionChange(event: string): void {
    this.allowAutoCostUpdate = false;
    this.selectedOptionTipoCotizacion = event;

    const isCotizador = event === 'suboption3' || event === 'suboption5';
    const isMatriz =
      event === 'suboption4' && this.selectedOptionTipoSolicitud === 'option1';
    const isAcred =
      event === 'suboption4' && this.selectedOptionTipoSolicitud === 'option2';

    // Reset campos si no es cotizador
    if (!isCotizador) {
      this.days.reset();
      this.cost = 0;
    }

    // Lógica de visibilidad
    this.showCotizador = isCotizador;
    this.showTableMatriz = isMatriz;
    this.showTablesAcred = isAcred;
    this.showFondo = false;

    // Cargar parámetros si es necesario
    if (isMatriz || isAcred) {
      this.getParameters();
    }
  }

  handleAction(event: any) {
    if (Action.create === event.action) {
      if (event.element.calculoMetodo == true) {
        this.showAddTeamEquipment(event.element);
      } else {
        this.parametersAdd.push(event.element);
      }
      this.showTableMatrizAdd = true;
    }
    if (Action.delete === event.action) {
      this.parametersAdd = this.parametersAdd.filter((e) => e != event.element);
    }
  }

  showAddTeamEquipment(element: any) {
    this.snackbarService.open('El metodo requiere de asignación de equipos.', 'Agregar', 'info');
    this.cantidadEquipos = element.equiposMetodo;
    this.matrizItem = element;
    this.addMethod = true;
    setTimeout(() => {
      this.openDialogWithTemplate(this.modalCantidadTemplate, '300px', '280px');
    }, 1000);
    ;
  }

  handleActionAutActividad(event: any) {
    if (Action.create === event.action) {
      this.elementActividad.push(event.element);
      this.showTableMatrizAdd = true;
    }
    if (Action.delete === event.action) {
      this.elementActividad = this.elementActividad.filter(
        (e) => e != event.element
      );
    }
  }

  getPriceXdays(location: string) {
    if (parseInt(this.days.value!) < 2) {
      this.msnErrorDays = '¡Debes digitar un valor númerico mayor a 1!';
      this.cost = 0;
      return;
    }

    this.msnErrorDays = '';
    this.allowAutoCostUpdate = true;

    this.simulatorService
      .getXdays(this.days.value, location)
      .subscribe((response: any) => {
        if (response.result) {
          this.cost = response.result.valor;
        }
      });
  }

  showModalRadioCero() {
    this.openDialogWithTemplate(this.modalRadioCeroTemplate, '560px', '709px');
  }

  showModalCantidadEquipos(e: any) {
    this.addMethod = false;
    this.elementEquipo = e.element;
    this.openDialogWithTemplate(this.modalCantidadTemplate, '300px', '280px');
  }

  addEquipos() {
    if (this.addMethod) {
      if (this.cantidadEquipos >= 1) {
        this.matrizItem.equiposMetodo = parseInt(this.cantidadEquipos.toString());
        this.parametersAdd.push(this.matrizItem);
      } else {
        this.snackbarService.open('La cantidad minima de equipos es 1.', 'Agregar', 'error');
      }
    } else {
      this.elementEquipo.cantidad = this.cantidadEquipos;
      this.elementsEquipos.push(this.elementEquipo);
      this.showTableMatrizAdd = true;
      this.elementEquipo = null;
    }

  }

  // Método para enviar datos al servidor
  sendSimuladorPorMatrizAcreditacion() {
    if (this.parametersAdd.length > 0) {
      this.updateTipoLugar();
      const datos = this.parametersAdd;

      this.simulatorService.setSimuladorPorMatrizAcreditacion(datos).subscribe(
        (respuesta: any) => {
          this.cantParameters = respuesta.result.cantidad;
          this.daysModalInSitu = respuesta.result.diasVisita;
          this.daysModalTotal = respuesta.result.diasEvaluacion;
          this.cost = respuesta.result.valor;
          setTimeout(() => {
            this.openDialogWithTemplate(this.modalTemplate, '540px', '604px');
          }, 1000);
        },
        (error) => {
          console.error('Error en la solicitud POST', error);
        }
      );
    }

  }

  updateTipoLugar() {
    this.parametersAdd = this.parametersAdd.map((item) => {
      item.tipoLugar = this.selectedLocation
      return item;
    });
  }

  deleteItem(item: any) {
    this.parametersAdd = this.parametersAdd.filter((e) => e != item);
  }

  deleteItemEquipo(item: any) {
    this.elementsEquipos = this.elementsEquipos.filter((e) => e != item);
  }

  deleteItemActividad(item: any) {
    this.elementActividad = this.elementActividad.filter((e) => e != item);
  }

  // Método para enviar datos al servidor
  sendSimuladorPorMatrizAutorizacion() {
    const datos = {
      idtipoOrganizacion: this.idTipoOrganizacion,
      tipoLugar: this.selectedLocation,
      equipos: this.elementsEquipos,
      actividades: this.elementActividad,
    };
    this.simulatorService.setSimuladorPorMatrizAutoriacion(datos).subscribe(
      (respuesta: any) => {
        this.cantParameters = respuesta.result.cantidad;
        this.daysModalInSitu = respuesta.result.diasVisita;
        this.daysModalTotal = respuesta.result.diasEvaluacion;
        this.cost = respuesta.result.valor;
        setTimeout(() => {
          this.openDialogWithTemplate(this.modalTemplate, '540px', '604px');
        }, 500);
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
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

    this.matDialogRef.afterClosed().subscribe((res) => { });
  }

  updateCost() {
    if (!this.days.value || parseInt(this.days.value) < 2) {
      this.msnErrorDays = '¡Debes digitar un valor numérico mayor a 1!';
      this.cost = 0;
      return;
    }

    this.msnErrorDays = '';
    this.simulatorService
      .getXdays(this.days.value, this.selectedLocation)
      .subscribe((response: any) => {
        if (response.result) {
          this.cost = response.result.valor; // Obtén el costo dinámicamente desde el backend
        }
      });
  }

  onLocationChange(event: any) {
    this.selectedLocation = event.value;
    this.updateCost(); // Recalcula el costo cuando cambia la ubicación
  }
}
