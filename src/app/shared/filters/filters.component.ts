import { Component } from '@angular/core';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { DataService } from 'src/app/services/common/data.service';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss']
})
export class FiltersComponent {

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

  constructor(
    private parametersService: ParametersService,
    private dataService: DataService
  ) { }

  onClickFilter(event: any) {
    if (event && this.showFilters == false) {
      this.getAllMatriz();
      this.showFilters = true;
    } else {
      this.showFilters = false;
    }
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
      if (response) {
        this.options_componente = response;
      }
    });
  }

  getActividadPorMatrizComponente(idMatriz: any, idComponente: any) {
    this.parametersService
      .getActividadPorMatrizComponente(idMatriz, idComponente)
      .subscribe((response: any) => {
        if (response) {
          this.options_actividad = response;
        }
      });
  }

  getGrupoPorMatrizComponenteActividad(idMatriz: any, idComponente: any, idActividad: any) {
    this.parametersService
      .getGrupoPorActividadMatrizComponente(idMatriz, idComponente, idActividad)
      .subscribe((response: any) => {
        if (response) {
          this.options_grupo = response;
        }
      });
  }

  getVariablePorGrupo(idMatriz: any, idComponente: any, idActividad: any, idGrupo: any) {
    this.parametersService.getVariablePorGrupo(idMatriz, idComponente, idActividad, idGrupo)
      .subscribe((response: any) => {
        if (response) {
          this.options_variable = response;
        }
      });
  }

  getTecnicaPorVariable(idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any) {
    this.parametersService.getTecnicaPorVariable(idMatriz, idComponente, idActividad, idGrupo, idVariable)
      .subscribe((response: any) => {
        if (response) {
          this.options_tecnica = response;
        }
      });
  }

  getMetodoPorTecnica(idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any, idTecnica: any) {
    this.parametersService.getMetodoPorTecnica(idMatriz, idComponente, idActividad, idGrupo, idVariable, idTecnica)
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
    this.getComponentesPorMatriz(this.selectedMatriz);
  }

  onOptionComponentChange(event: any) {
    this.selectedComponent = event;
    this.getActividadPorMatrizComponente(
      this.selectedMatriz,
      this.selectedComponent
    );
  }

  onOptionActividadChange(event: any) {
    this.selectedActividad = event;
    this.getGrupoPorMatrizComponenteActividad(
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad
    );
  }

  onOptionGrupoChange(event: any) {
    this.selectedGrupo = event;
    this.getVariablePorGrupo(
      this.selectedMatriz,
      this.selectedComponent,
      this.selectedActividad,
      this.selectedGrupo
    );
  }

  onOptionVariableChange(event: any) {
    this.selectedVariable = event;
    this.getTecnicaPorVariable(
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
    this.options_componente = [];
    this.options_componente = [{ idComponente: '', descripcion: 'Seleccione..' }];
    this.options_actividad = [];
    this.options_actividad = [{ idActividad: '', descripcion: 'Seleccione..' }];
    this.options_grupo = [];
    this.options_grupo = [{ idGrupo: '', descripcion: 'Seleccione..' }];
    this.options_variable = [];
    this.options_variable = [{ idVariable: '', descripcion: 'Seleccione..' }];
    this.options_metodo = [];
    this.options_metodo = [{ idMetodo: '', descripcion: 'Seleccione..' }];
    this.options_tecnica = [];
    this.options_tecnica = [{ idTecnica: '', descripcion: 'Seleccione..' }];
    this.options_matriz = [];
    this.options_matriz = [{ idMatriz: '', descripcion: 'Seleccione..' }];
    this.getAllMatriz();
    const data = '';
    this.dataService.setSharedData(data);
  }

}
