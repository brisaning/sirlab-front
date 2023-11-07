import { Component, ViewChild, OnInit } from '@angular/core';
import { Action } from './../../../core/const/action';
import { headetTable, actionTable } from 'src/app/core/models/general.model';
import { ShowTable, ApiResponse } from '../../../models/parameters';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DataService } from 'src/app/services/common/data.service';

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.scss'],
})
export class SimulatorComponent implements OnInit {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;
  parameters: ShowTable[] = [];
  headers: headetTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
  ];

  actions: actionTable[] = [{ icon: 'add_circle', id: 1 }];
  receivedData: any;

  isLoading: boolean = false;
  pageSize: number = 5;
  pageIndex: number = 0;
  selectedOptionTipoSolicitud: string = '';
  selectedOptionTipoCotizacion: string = '';
  showAviso: boolean = false;
  showFondo: boolean = true;
  showCotizador: boolean = false;
  showTableMatriz: boolean = false;
  showFilters: boolean = false;

  options_tipo_solicitud: any[] = [
    { value: 'option1', label: 'Acreditación' },
    { value: 'option2', label: 'Autorización' },
  ];

  constructor(
    private parametersService: ParametersService,
    private dataService: DataService
  ) {}

  ngOnInit() {
    this.getParameters();
    this.dataService.data$.subscribe((data) => {
      this.receivedData = data;
      console.log(this.receivedData);
    });
  }

  getParameters() {
    this.parametersService
      .getAllParametros()
      .subscribe((response: ApiResponse) => {
        if (response.result.items) {
          this.parameters = response.result.items.map((element) => {
            return {
              matrizDescripcion: element.matrizDescripcion,
              componenteDescripcion: element.componenteDescripcion,
              actividadDescripcion: element.actividadDescripcion,
              grupoDescripcion: element.grupoDescripcion,
              variableDescripcion: element.variableDescripcion,
              tecnicaDescripcion: element.tecnicaDescripcion,
              metodoDescripcion: element.metodoDescripcion,
            };
          });
          this.isLoading = true;
          console.log(this.parameters);
          //this.dataStatic = this.data;
          //this.cdr.detectChanges();
          //this.tableComp.cargeData();
        }
      });
  }

  onOptionTipoSolicitudChange(event: any) {
    if (event !== 'option1' || event !== 'option2') {
      this.showFondo = true;
      this.showAviso = false;
      this.showCotizador = false;
      this.showTableMatriz = false;
    } else {
      this.selectedOptionTipoSolicitud = event;
      this.showAviso = true; // Ocultar el aviso cuando se cambia la opción
    }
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
      this.selectedOptionTipoCotizacion = event;
      this.showCotizador = false;
      this.showTableMatriz = true;
      this.showFondo = false;
    }
  }

  onClickFilter(event: any) {
    if (event) {
      this.showFilters = true;
    } else {
      this.showFilters = false;
    }
  }

  handleAction(id: number) {
    if (Action.create === id) {
      //this.router.navigate(['/dashboard/parametros-matrices']);
    }
  }
}
