import { Component, ChangeDetectorRef, ViewChild } from '@angular/core';
import { Action } from '../../../../../core/const/action';
import { Router } from '@angular/router';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

const ELEMENT_DATA: any[] = [
  { id: 1, name: 'Oficios y plantillas' },
  { id: 2, name: 'Acreditación' },
  { id: 3, name: 'Autorización' },
  { id: 4, name: 'Alertas' },
  { id: 5, name: 'Comunicados' },
  { id: 6, name: 'Tarifas' },
  { id: 7, name: 'Parámetros por días'}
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
  dataStatic = ELEMENT_DATA;
  yourActions: any[] = [
    { icon: 'add_circle', id: 1, msg: 'nuevo párametro' },
    { icon: 'settings', id: 2, msg: 'Configuración de párametros' },
  ];
  yourFilters: any[] = [{ label: 'Buscar parametro', name: 'name' }];
  searchTerm = '';
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  constructor(private router: Router, private cdr: ChangeDetectorRef,
    private snackbarService: SnackbarService,) {}

  onSearch() {
    this.yourData = this.dataStatic.filter((item: any) =>
      item.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  handleAction(actionElement: any) {
    let IdParametro = 0;
    switch (actionElement.action) {
      case Action.create :

        if (actionElement.element.id === 2 
          || actionElement.element.id === 3 
          ) {
          IdParametro = actionElement.element.id === 2? 1 : 2;
          this.router.navigate([
            `/admin/parametros-matrices/${IdParametro}`,
          ]);
        }
        if (actionElement.element.id === 6 
          || actionElement.element.id === 7
          || actionElement.element.id === 1
          || actionElement.element.id === 4
          || actionElement.element.id === 5 ) {
          this.snackbarService.open('No hay parámetros para añadir', 'Info', 'info');
          break;
        }
        break;
        
      case Action.update :
        if (actionElement.element.id === 2) {
          this.router.navigate([
          `/admin/parametros-filtros/`,
        ]);
        }
        else if (actionElement.element.id === 3) {
          this.router.navigate([
            `/admin/parametros-filtros-autorizacion/`,
          ]);
        } else if (actionElement.element.id === 6 ) {
          this.router.navigate([
            `/admin/parametros-tarifas/`,
          ]);
        } else if (actionElement.element.id === 7 ) {
          this.router.navigate([
            `/admin/parametros-por-dias/`,
          ]);
        } else if(actionElement.element.id === 1
                || actionElement.element.id === 4
                || actionElement.element.id === 5 )
        {
          this.snackbarService.open('No hay parámetros para configurar', 'Info', 'info');
        }

      break;

      default:
        break;
    }


    if (
      Action.create === actionElement.action &&
      actionElement.element.id === 2
    ) {


    }
    else if( Action.update === actionElement.action && actionElement.element.id === 2 ){

    }
  }
}
