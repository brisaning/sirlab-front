import {Component} from '@angular/core';
import {MatTableModule} from '@angular/material/table';

export interface PeriodicElement {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

const ELEMENT_DATA: PeriodicElement[] = [
  {position: 1, name: 'Módulo 1', weight: 1.0079, symbol: 'H'},
  {position: 2, name: 'Módulo 2', weight: 4.0026, symbol: 'He'},
  {position: 3, name: 'Módulo 3', weight: 6.941, symbol: 'Li'},
  {position: 4, name: 'Módulo 4', weight: 9.0122, symbol: 'Be'},
  {position: 5, name: 'Módulo 5', weight: 10.811, symbol: 'B'},
];

/**
 * @title Basic use of `<table mat-table>`
 */


@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.scss']
})
export class ModulesComponent {
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
  dataSource = ELEMENT_DATA;
}
