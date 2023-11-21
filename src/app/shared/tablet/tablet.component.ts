import {
  Component,
  Input,
  ViewChild,
  AfterViewInit,
  OnInit,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { MatPaginator, MatPaginatorIntl, PageEvent } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { DataService } from 'src/app/services/common/data.service';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-tablet',
  templateUrl: './tablet.component.html',
  styleUrls: ['./tablet.component.scss'],
})
export class TabletComponent implements OnInit, AfterViewInit, OnChanges {
  @Input() data: any[] | undefined;
  @Input() headers: any[] | undefined;
  @Input() actions: any[] | undefined;
  @Input() filters: any[] | undefined; // Campos dinámicos de filtrado
  @Input() title: string | undefined; // Título principal de la tabla
  @Output() actionClicked: EventEmitter<any> = new EventEmitter<any>();
  @Output() actionPaginator: EventEmitter<any> = new EventEmitter<any>();
  pageIndex: number | undefined;
  pageSizeOptions = [10, 15, 30, 50];
  filterForm: any;

  constructor(private dataService: DataService, private matPaginatorIntl: MatPaginatorIntl) {
    this.filterForm = new FormGroup({});
  }

  displayedColumns: string[] | undefined;
  dataSource!: MatTableDataSource<any>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngOnInit() {
    this.matPaginatorIntl.itemsPerPageLabel = 'Elementos por página';
    this.cargeData();
    this.sendData();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['data']) {
      this.cargeData();
      this.sendData();
    }
  }

  pageEvent!: PageEvent;

  handlePageEvent(e: PageEvent) {
    this.pageEvent = e;
    this.pageIndex = e.pageIndex;
    this.sendData();
  }

  cargeData() {
    this.dataSource = new MatTableDataSource<any>(this.data);
    if (this.headers != undefined) {
       this.displayedColumns = [
      ...this.headers.map((header) => header.descripcion),
      'action',
    ];
    // Inicializar los campos de filtro en el formulario
    console.log(this.dataSource.data );
    this.carguepaginador();
    this.initializeFilterForm();
    }

  }

  ngAfterViewInit() {
    this.carguepaginador();
  }

  carguepaginador() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    console.log(this.dataSource.data );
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
    };
    this.dataService.sendData(paginatorElement);
  }

  applyFilter() {
    console.log(this.filterForm.value);
    const filterValue = this.filterForm.value.filter.toLowerCase();
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  initializeFilterForm() {
   if (this.filters?.length != undefined ) {
     {
 for (const filter of this.filters) {
      this.filterForm.addControl(filter.name, new FormControl(''));
    }
     }
   }

  }
}
