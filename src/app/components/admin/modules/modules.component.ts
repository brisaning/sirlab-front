import {Component, OnInit} from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';

const ELEMENT_DATA: any[] = [
  { name: 'Oficios y plantillas' },
  { name: 'Acreditación' },
  { name: 'Autorización' },
  { name: 'Alertas' },
  { name: 'Comunicados' },
];

/**
 * @title Basic use of `<table mat-table>`
 */


@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.scss']
})
export class ModulesComponent implements OnInit {
  yourHeaders: any[] = [
    { name: 'Parametrizacion del sistema', descripcion: 'name' },
  ];
  yourData = ELEMENT_DATA;
  yourActions: any[] = [
    { icon: 'add_circle', id: 1 },
    { icon: 'settings', id: 2 },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    
  }

  handleAction(actionElement: any) {
    if (Action.create === actionElement.id) {
      this.router.navigate(['/dashboard/parametros-matrices']);
    }
  }
}
