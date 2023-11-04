import { Component } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';

const ELEMENT_DATA: any[] = [
  { name: 'Oficios y plantillas' },
  { name: 'Acreditación' },
  { name: 'Autorización' },
  { name: 'Alertas' },
  { name: 'Comunicados' }
];

@Component({
  selector: 'app-parameters',
  templateUrl: './parameters.component.html',
  styleUrls: ['./parameters.component.scss'],
})
export class ParametersComponent {
  title: any = 'Módulo Parámetros';
  yourHeaders: any[] = [
    { name: 'Parametrizacion del sistema', descripcion: 'name' },
  ];
  yourData = ELEMENT_DATA;
  yourActions: any[] = [
    { icon: 'add_circle', id: 1 },
    { icon: 'settings', id: 2 },
  ];
  yourFilters: any[] = [{ label: 'Buscar parametro', name: 'name' }];

  constructor(private router: Router) {}

  handleAction(actionElement: any) {
    if (Action.create === actionElement.id) {
      this.router.navigate(['/dashboard/parametros-matrices']);
    }
  }
}
