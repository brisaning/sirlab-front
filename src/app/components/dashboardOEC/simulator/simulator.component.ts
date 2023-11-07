import { Component, ViewChild, OnInit } from '@angular/core';
import { FormControl } from '@angular/forms';
import { Action } from './../../../core/const/action';
import { headetTable, actionTable } from 'src/app/core/models/general.model';
import { ShowTable, ApiResponse } from '../../../models/parameters';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { SimulatorService } from 'src/app/services/simulator/simulator.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DataService } from 'src/app/services/common/data.service';
import { empty } from 'rxjs';

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.scss'],
})
export class SimulatorComponent implements OnInit {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;
  days = new FormControl('');
  selectedLocation = '';
  parameters: ShowTable[] = [];
  parametersAdd: ShowTable[] = [
    {
      matrizDescripcion: 'Aceite Dieléctrico',
      componenteDescripcion: 'Aceite Dieléctrico',
      actividadDescripcion: 'Análisis',
      grupoDescripcion: 'Bifenilos Policlorados',
      variableDescripcion: 'Aroclor 1242',
      tecnicaDescripcion: 'sdagdsagf',
      metodoDescripcion: 'fsadfsdaf',
    },
  ];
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
  actionsAdd: actionTable[] = [{ icon: 'delete', id: 3 }];
  receivedData: any;
  cost: number = 0;

  isLoading: boolean = false;
  pageSize: number = 10;
  pageIndex: number = 1;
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
    private dataService: DataService,
    private simulatorService: SimulatorService
  ) {}

  ngOnInit() {
    this.getParameters();
    this.dataService.data$.subscribe((data) => {
      if (!empty(data)) {
        this.pageIndex = data.pageIndex;
        this.pageSize = data.pageSize;
      }
    });
  }

  getParameters() {
    this.parametersService
      .getAllParametros(this.pageIndex, this.pageSize)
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

  handleAction(event: any) {
    if (Action.create === event.action) {
      console.log(event.element);
      this.parametersAdd.push(event.element);
      this.isLoading = true;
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
          console.log(response.result);
        }
      });
  }
}
