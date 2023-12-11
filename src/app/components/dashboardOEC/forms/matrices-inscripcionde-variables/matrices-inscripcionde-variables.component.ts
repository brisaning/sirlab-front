import { ChangeDetectorRef, Component, Input, ViewChild } from '@angular/core';
import { actionTable, headerTable } from 'src/app/core/models/general.model';
import { Actividades, ApiResponseAcreditacion, Equipos, ParametroAcreditacion } from 'src/app/models/parameters';
import { DataService } from 'src/app/services/common/data.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from 'src/app/core/const/action';

const ELEMENT_DATA: ParametroAcreditacion[] = [];
const ELEMENT_DATA_AUT: Equipos[] = [];
const ELEMENT_DATA_AUT2: Actividades[] = [];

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

  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
  ];

  parameters = ELEMENT_DATA;
  parametersAdd = ELEMENT_DATA;
  options_tipo_org: any[] = [];
  selectedLocation = '';
  actions: actionTable[] = [{ icon: 'add_circle', id: 1 }];
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3 }];
  name: string = '';
  descr: string = '';
  isLoading: boolean = false;

  constructor(
    private parametersService: ParametersService,
    private simulatorService: SimulatorService,
    private dialogService: DialogService,
    private dataService: DataService
  ) {}

  ngOnInit() {
    this.getAllTipoOrganizaciones();
    this.getParameters();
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

}
