import { Component, ViewChild, OnInit, TemplateRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Action } from './../../../core/const/action';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { ShowTable, ApiResponse } from '../../../models/parameters';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

const ELEMENT_DATA: ShowTable[] = [];
const DATA_SEND: any[] = [];

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.scss'],
})
export class SimulatorComponent implements OnInit {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  days = new FormControl('');
  selectedLocation = '';
  parameters = ELEMENT_DATA;
  parametersAdd = ELEMENT_DATA;
  dataSendAcredit = DATA_SEND;
  daysModalInSitu: number = 0;
  daysModalTotal: number = 0;
  cantParameters: number = 0;

  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
  ];

  actions: actionTable[] = [{ icon: 'add_circle', id: 1 }];
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3 }];
  receivedData: any;
  cost: number = 0;

  isLoading: boolean = false;
  selectedOptionTipoSolicitud: string = '';
  selectedOptionTipoCotizacion: string = '';
  selectedMatriz: string = '';
  selectedComponent: string = '';
  showAviso: boolean = false;
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showTableMatrizAdd: boolean = false;
  showFilters: boolean = false;

  options_tipo_solicitud: any[] = [
    { value: 'option1', label: 'Acreditación' },
    { value: 'option2', label: 'Autorización' },
  ];

  options_tipo_org: any[] = [];
  options_matriz: any[] = [];
  options_componente: any[] = [];
  options_actividad: any[] = [];
  options_tecnica: any[] = [];
  options_grupo: any[] = [];
  options_variable: any[] = [];
  options_metodo: any[] = [];

  constructor(
    private parametersService: ParametersService,
    private simulatorService: SimulatorService,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    this.getAllTipoOrganizaciones();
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

  getAllMatriz() {
    this.parametersService.getAllMatriz().subscribe((response: any) => {
      if (response.result) {
        this.options_matriz = response.result;
      }
    });
  }

  getComponentesPorMatriz(idMatriz: any) {
    this.parametersService.getComponentesPorMatriz(idMatriz).subscribe((response: any) => {
        if (response.result) {
          this.options_componente = response.result;
        }
      });
  }

  getActividadPorMatrizComponente(idMatriz: any, idComponente: any) {
    this.parametersService
      .getActividadPorMatrizComponente(idMatriz, idComponente)
      .subscribe((response: any) => {
        if (response.result) {
          this.options_actividad = response.result;
        }
      });
  }

  getParameters() {
    this.parametersService
      .getAllParametros()
      .subscribe((response: ApiResponse) => {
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
            };
          });
          this.isLoading = true;
        }
      });
  }

  onOptionTipoSolicitudChange(event: any) {
    if (event !== 'option1' || event !== 'option2') {
      this.showFondo = true;
      this.showAviso = false;
      this.showCotizador = false;
      this.showTableMatriz = false;
    }
    this.selectedOptionTipoSolicitud = event;
    this.showAviso = true; // Mostrar el aviso cuando se cambia la opción
  }

  onOptionTipoCotizacionChange(event: any) {
    if (
      event !== 'suboption3' ||
      event !== 'suboption4' ||
      event !== 'suboption5' ||
      event !== 'suboption6'
    ) {
      this.showCotizador = false;
      this.showTableMatriz = false;
    }
    if (event === 'suboption3' || event === 'suboption5') {
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = true;
      this.showTableMatriz = false;
      this.showFondo = false;
    }
    if (event === 'suboption4' || event === 'suboption6') {
      this.getParameters();
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = false;
      this.showTableMatriz = true;
      this.showFondo = false;
    }
  }

  onOptionMatrizChange(event: any) {
    this.selectedMatriz = event;
    this.getComponentesPorMatriz(this.selectedMatriz);
  }

  onOptionComponentChange(event: any) {
    this.selectedComponent = event;
    this.getActividadPorMatrizComponente(
      this.selectedMatriz,
      this.selectedComponent
    );
  }

  onClickFilter(event: any) {
    if (event && this.showFilters == false) {
      this.getAllMatriz();
      this.showFilters = true;
    } else {
      this.showFilters = false;
    }
  }

  cleanFilters() {
    this.options_matriz = [];
  }

  handleAction(event: any) {
    if (Action.create === event.action) {
      this.parametersAdd.push(event.element);
      this.showTableMatrizAdd = true;
    }
    if (Action.delete === event.action) {
      console.log('elim');
    }
  }

  getPriceXdays(location: string) {
    this.simulatorService
      .getXdays(this.days.value, location)
      .subscribe((response: any) => {
        if (response.result) {
          this.cost = response.result.valor;
        }
      });
  }

  // Método para enviar datos al servidor
  sendSimuladorPorMatrizAcreditacion() {
    const datos = this.parametersAdd;
    this.simulatorService.setSimuladorPorMatrizAcreditacion(datos).subscribe(
      (respuesta: any) => {
        this.cantParameters = respuesta.result.cantidad;
        this.daysModalInSitu = respuesta.result.diasVisita;
        this.daysModalTotal = respuesta.result.diasEvaluacion;
        this.cost = respuesta.result.valor;
        this.openDialogWithTemplate(this.modalTemplate, '515px', '604px');
        console.log('Solicitud POST exitosa', respuesta);
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

  deleteItem(item: any) {
    this.parametersAdd.splice(item);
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
