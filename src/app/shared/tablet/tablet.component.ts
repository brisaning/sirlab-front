import {
  Component,
  Input,
  ViewChild,
  AfterViewInit,
  OnInit,
  Output,
  EventEmitter,
} from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-tablet',
  templateUrl: './tablet.component.html',
  styleUrls: ['./tablet.component.scss'],
})
export class TabletComponent implements OnInit, AfterViewInit {
  @Input() data: any[];
  @Input() headers: any[];
  @Input() actions: any[];
  @Output() actionClicked: EventEmitter<any> = new EventEmitter<any>();

  constructor() {
    this.data = [];
    this.headers = [];
    this.actions = [];
    this.displayedColumns = [];
  }

  displayedColumns: string[];
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.cargeData();
  }

  cargeData() {
    this.dataSource = new MatTableDataSource<any>(this.data);
    console.log(this.dataSource);
    this.displayedColumns = [
      ...this.headers.map((header) => header.descripcion),
      'action',
    ];
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  performAction(action: any, element: any) {
    const actionElement = {
      action: action.id,
      element: element,
    };
    this.actionClicked.emit(actionElement);
  }
}
