import { Component } from '@angular/core';
import { Action } from './../../../core/const/action';

const ELEMENT_DATA: any[] = [];

@Component({
  selector: 'app-simulator',
  templateUrl: './simulator.component.html',
  styleUrls: ['./simulator.component.scss'],
})
export class SimulatorComponent {
  yourHeaders: any[] = [
    { name: 'MATRIZ', descripcion: 'MATRIZ' },
    { name: 'COMPONENTE', descripcion: 'COMPONENTE' },
    { name: 'ACTIVIDAD', descripcion: 'ACTIVIDAD' },
    { name: 'GRUPO', descripcion: 'GRUPO' },
    { name: 'VARIABLE', descripcion: 'VARIABLE' },
    { name: 'TÉCNICA', descripcion: 'TÉCNICA' },
    { name: 'MÉTODO', descripcion: 'MÉTODO' },
  ];
  yourData = ELEMENT_DATA;
  yourActions: any[] = [{ icon: 'add_circle', id: 1 }];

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
