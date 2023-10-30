import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { Action } from './../../../core/const/action';

const ELEMENT_DATA: any[] = [
  { name: 'Oficios y plantillas' },
  { name: 'Acreditación' },
  { name: 'Autorización' },
  { name: 'Alertas' },
  { name: 'Comunicados' },
];

@Component({
  selector: 'app-parameters-arrays',
  templateUrl: './parameters-arrays.component.html',
  styleUrls: ['./parameters-arrays.component.scss'],
})
export class ParametersArraysComponent implements OnInit {
  yourHeaders: any[] = [{ name: 'Matriz', descripcion: 'descripcion' }];
  yourData: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2 },
    { icon: 'add_circle', id: 1 },
  ];
  isLoading: boolean = false;

  constructor(
    private parametersService: ParametersService,
    private router: Router
  ) {}

  ngOnInit() {
    this.getAllMatriz();
  }

  getAllMatriz() {
    this.parametersService.getAllArrays().subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.isLoading = true;
      } else {
        alert('Error al realizar la consulta');
      }
    });
  }

  handleAction(actionElement: any) {
    console.log(actionElement);
    if (Action.create === actionElement.action) {
      this.router.navigate([
        `/dashboard/parametros-componentes/${actionElement.element.idMatriz}`,
      ]);
    }
  }
}
