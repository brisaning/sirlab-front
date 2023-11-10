import {
  Component,
  Input,
  ViewChild,
  AfterViewInit,
  OnInit,
  Output,
  EventEmitter,
} from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { DataService } from 'src/app/services/common/data.service';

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
  @Output() actionPaginator: EventEmitter<any> = new EventEmitter<any>();
  length = 5400;
  pageSize = 10;
  pageIndex = 1;
  pageSizeOptions = [5, 10, 25];

  constructor(private dataService: DataService) {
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
    this.sendData();
  }

  pageEvent!: PageEvent;

  handlePageEvent(e: PageEvent) {
    this.pageEvent = e;
    this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
    this.sendData();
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

  sendData() {
    const paginatorElement = {
      pageIndex: this.pageIndex,
      pageSize: this.pageSize,
    };
    this.dataService.sendData(paginatorElement);
  }
}
