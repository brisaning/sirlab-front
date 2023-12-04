import { Component, ViewChild, OnInit, TemplateRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Action } from './../../../core/const/action';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { ShowTable, ApiResponse } from '../../../models/parameters';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { DataService } from 'src/app/services/common/data.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { FiltersComponent } from 'src/app/shared/filters/filters.component';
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

  @ViewChild(FiltersComponent)
  filterComp!: FiltersComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalRadioCero', { static: true })
  modalRadioCeroTemplate!: TemplateRef<any>;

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
  showAviso: boolean = false;
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showTableMatrizAdd: boolean = false;
  showTablesAcred: boolean = false;

  options_tipo_solicitud: any[] = [
    { value: 'option1', label: 'Acreditación' },
    { value: 'option2', label: 'Autorización' },
  ];

  options_tipo_org: any[] = [];

  constructor(
    private parametersService: ParametersService,
    private simulatorService: SimulatorService,
    private dialogService: DialogService,
    private dataService: DataService
  ) {
  }

  ngOnInit() {
    this.getAllTipoOrganizaciones();
    this.dataService.getSharedData().subscribe((data) => {
      if (data === '') {
        this.getParameters();
      }
      this.parameters = data;
    });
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
    console.log(event);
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
    console.log(event);
    console.log(this.selectedOptionTipoSolicitud);
    if (
      event !== 'suboption3' ||
      event !== 'suboption4' ||
      event !== 'suboption5' ||
      event !== 'suboption6'
    ) {
      this.showCotizador = false;
      this.showTableMatriz = false;
      this.showTablesAcred = false;
    }
    if (event === 'suboption3' || event === 'suboption5') {
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = true;
      this.showTableMatriz = false;
      this.showTablesAcred = false;
      this.showFondo = false;
    }
    if (event === 'suboption4' && this.selectedOptionTipoSolicitud === 'option1') {
      this.getParameters();
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = false;
      this.showTablesAcred = false;
      this.showTableMatriz = true;
      this.showFondo = false;
    }
    if (event === 'suboption4' && this.selectedOptionTipoSolicitud === 'option2') {
      this.getParameters();
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = false;
      this.showTableMatriz = false;
      this.showTablesAcred = true;
      this.showFondo = false;
    }
  }

  handleAction(event: any) {
    if (Action.create === event.action) {
      this.parametersAdd.push(event.element);
      this.showTableMatrizAdd = true;
      console.log(this.parametersAdd);
    }
    if (Action.delete === event.action) {
      this.parametersAdd = this.parametersAdd.filter(e => e != event.element);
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

  showModalRadioCero() {
    this.openDialogWithTemplate(this.modalRadioCeroTemplate, '560px', '709px');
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
}
