import { Component, Input } from '@angular/core';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { DataService } from 'src/app/services/common/data.service';
import { ApiResponseAcreditacion, ParametroAcreditacion } from 'src/app/models/parameters';

const ELEMENT_DATA: ParametroAcreditacion[] = [];

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss']
})
export class FiltersComponent {

  @Input()
  tipoSolicitud!: number;

  seletedParametro : number = 1;
  selectedMatriz: string = '';
  selectedComponent: string = '';
  selectedActividad: string = '';
  selectedGrupo: string = '';
  selectedVariable: string = '';
  selectedTecnica: string = '';
  selectedMetodo: string = '';
  showFilters: boolean = false;
  options_matriz: any[] = [{ idMatriz: '', descripcion: 'Seleccione..' }];
  options_componente: any[] = [{ idComponente: '', descripcion: 'Seleccione..' }];
  options_actividad: any[] = [{ idActividad: '', descripcion: 'Seleccione..' }];
  options_tecnica: any[] = [{ idTecnica: '', descripcion: 'Seleccione..' }];
  options_grupo: any[] = [{ idGrupo: '', descripcion: 'Seleccione..' }];
  options_variable: any[] = [{ idVariable: '', descripcion: 'Seleccione..' }];
  options_metodo: any[] = [{ idMetodo: '', descripcion: 'Seleccione..' }];
  
  parameters = ELEMENT_DATA;
  selectedLocation = '';
  isLoading: boolean = false;

  constructor(
    private parametersService: ParametersService,
    private dataService: DataService
  ) { }

  onClickFilter(event: any, acreditacionAutorizacion = 1) {
    if (event && this.showFilters == false) {
      this.getAllMatriz(acreditacionAutorizacion);
      this.showFilters = true;
    } else {
      this.showFilters = false;
    }
  }

  getAllMatriz(acreditacionAutorizacion = 1) {
    this.parametersService.getAllParametros().subscribe((response: ApiResponseAcreditacion) => {
      if (response.result.items) {
        this.parameters = response.result.items.map((element) => ({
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
        }));
      }
    });
    this.parametersService.getAllMatriz(acreditacionAutorizacion).subscribe((response: any) => {
      if (response.result) {
        this.options_matriz = [{ idMatriz: '', descripcion: 'Seleccione..' }, ...response.result];
        this.selectedMatriz = '';
        this.options_componente = [{ idComponente: '', descripcion: 'Seleccione..' }];
        this.selectedComponent = '';
        this.options_actividad = [{ idActividad: '', descripcion: 'Seleccione..' }];
        this.selectedActividad = '';
        this.options_grupo = [{ idGrupo: '', descripcion: 'Seleccione..' }];
        this.selectedGrupo = '';
        this.options_variable = [{ idVariable: '', descripcion: 'Seleccione..' }];
        this.selectedVariable = '';
        this.options_tecnica = [{ idTecnica: '', descripcion: 'Seleccione..' }];
        this.selectedTecnica = '';
        this.options_metodo = [{ idMetodo: '', descripcion: 'Seleccione..' }];
        this.selectedMetodo = '';
      }
    });
  }

  getComponentesPorMatriz(acreditacionAutorizacion = 1, idMatriz: any) {
    this.parametersService.getComponentesPorMatriz(acreditacionAutorizacion, idMatriz).subscribe((response: any) => {
      if (response) {
        this.options_componente = response;
      }
    });
  }

  getActividadPorMatrizComponente(acreditacionAutorizacion = 1, idMatriz: any, idComponente: any) {
    this.parametersService
      .getActividadPorMatrizComponente(acreditacionAutorizacion, idMatriz, idComponente)
      .subscribe((response: any) => {
        if (response) {
          this.options_actividad = response;
        }
      });
  }

  getGrupoPorMatrizComponenteActividad(acreditacionAutorizacion = 1, idMatriz: any, idComponente: any, idActividad: any) {
    this.parametersService
      .getGrupoPorActividadMatrizComponente(acreditacionAutorizacion, idMatriz, idComponente, idActividad)
      .subscribe((response: any) => {
        if (response) {
          this.options_grupo = response;
        }
      });
  }

  getVariablePorGrupo(acreditacionAutorizacion = 1, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any) {
    this.parametersService.getVariablePorGrupo(acreditacionAutorizacion, idMatriz, idComponente, idActividad, idGrupo)
      .subscribe((response: any) => {
        if (response) {
          this.options_variable = response;
        }
      });
  }

  getTecnicaPorVariable(acreditacionAutorizacion = 1, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any) {
    this.parametersService.getTecnicaPorVariable(acreditacionAutorizacion, idMatriz, idComponente, idActividad, idGrupo, idVariable)
      .subscribe((response: any) => {
        if (response) {
          this.options_tecnica = response;
        }
      });
  }

  getMetodoPorTecnica(acreditacionAutorizacion = 1, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any, idTecnica: any) {
    this.parametersService.getMetodoPorTecnica(acreditacionAutorizacion, idMatriz, idComponente, idActividad, idGrupo, idVariable, idTecnica)
      .subscribe((response: any) => {
        if (response) {
          this.options_metodo = response;
        }
      });
  }

  getParametrosByCriterio(idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any, idTecnica: any, idMetodo: any): void {
    this.parametersService.getParametrosByCriterio(idMatriz, idComponente, idActividad, idGrupo, idVariable, idTecnica, idMetodo)
      .subscribe((response: any) => {
        if (response) {
          const data = response;
          this.dataService.setSharedData(data);
        }
      });
  }

  onOptionMatrizChange(event: any) {
    this.selectedMatriz = event;
    this.selectedComponent = '';
    this.selectedActividad = '';
    this.selectedGrupo = '';
    this.selectedVariable = '';
    this.selectedTecnica = '';
    this.selectedMetodo = '';

    this.options_componente = [{ idComponente: '', descripcion: 'Seleccione..' }];
    this.options_actividad = [{ idActividad: '', descripcion: 'Seleccione..' }];
    this.options_grupo = [{ idGrupo: '', descripcion: 'Seleccione..' }];
    this.options_variable = [{ idVariable: '', descripcion: 'Seleccione..' }];
    this.options_tecnica = [{ idTecnica: '', descripcion: 'Seleccione..' }];
    this.options_metodo = [{ idMetodo: '', descripcion: 'Seleccione..' }];
    this.getComponentesPorMatriz(this.seletedParametro, this.selectedMatriz);
  }

  onOptionComponentChange(event: any) {
    this.selectedComponent = event;
    this.getActividadPorMatrizComponente(
      this.seletedParametro,
      this.selectedMatriz,
      this.selectedComponent
    );
  }

  onOptionActividadChange(event: any) {
    this.selectedActividad = event;
    this.getGrupoPorMatrizComponenteActividad(
      this.seletedParametro,
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad
    );
  }

  onOptionGrupoChange(event: any) {
    this.selectedGrupo = event;
    this.getVariablePorGrupo(
      this.seletedParametro,
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad,
      this.selectedGrupo
    );
  }

  onOptionVariableChange(event: any) {
    this.selectedVariable = event;
    this.getTecnicaPorVariable(
      this.seletedParametro,
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad,
      this.selectedGrupo,
      this.selectedVariable
    );
  }

  onOptionTecnicaChange(event: any) {
    this.selectedTecnica = event;
    this.getMetodoPorTecnica(
      this.seletedParametro,
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad,
      this.selectedGrupo,
      this.selectedVariable,
      this.selectedTecnica
    );
  }

  onOptionMetodoChange(event: any) {
    this.selectedMetodo = event;
  }

  onClickBuscar() {
    this.getParametrosByCriterio(this.selectedMatriz, this.selectedComponent, this.selectedActividad, this.selectedGrupo, this.selectedVariable, this.selectedTecnica, this.selectedMetodo);
  }

  cleanFilters() {  
  this.parametersService.getAllParametros();
  this.getAllMatriz();
  this.dataService.setSharedData(this.parameters);
  }
}
