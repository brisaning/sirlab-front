import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../services/parameters/parameters.service';
import { Action } from '../../../core/const/action';

@Component({
  selector: 'app-parameters-components',
  templateUrl: './parameters-components.component.html',
  styleUrls: ['./parameters-components.component.scss'],
})
export class ParametersComponentsComponent {
  yourHeaders: any[] = [{ name: 'Matriz', descripcion: 'descripcion' }];
  yourData: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2 },
    { icon: 'add_circle', id: 1 },
  ];
  isLoading: boolean = false;

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute
  ) {}

  ngOnInit() {
    this.getAllComponents();
  }

  getAllComponents() {
    this.parametersService
      .getComponentesPorMatriz(
        this.routeActive.snapshot.params['idParametroMatriz']
      )
      .subscribe((data) => {
        if (data) {
          this.yourData = data;
          this.isLoading = true;
        } else {
          alert('Error al realizar la consulta');
        }
      });
  }

  handleAction(actionElement: any) {
    if (Action.create === actionElement.id) {
      this.router.navigate([
        `/dashboard/parametros-actividades/${actionElement.element.idComponente}`,
      ]);
    }
  }
}
