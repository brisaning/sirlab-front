import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Action } from '@ngxs/store';
import { responseRolesResult, showtabletRoles } from 'src/app/core/models/admin.model';
import { actionTable, headerTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

interface Documento {
  nombreDocumento: string;
  tipoDocumento: string;
}

@Component({
  selector: 'app-consultar-solicitud',
  templateUrl: './resolver-reclamaciones.component.html',
  styleUrls: ['./resolver-reclamaciones.component.scss']
})
export class ResolverReclamacionesComponent implements OnInit {

  displayedColumns: string[] = ['nombreDocumento', 'tipoDocumento', 'acciones'];
  requisitosData = new MatTableDataSource<Documento>([]);
  documentosData = new MatTableDataSource<Documento>([]);

  @ViewChild(TabletComponent)
    tableComp!: TabletComponent;
  
    @ViewChild('delete', { static: true })
    deleteTemplate!: TemplateRef<any>;
  
    @ViewChild('activate', { static: true })
    activateTemplate!: TemplateRef<any>;
  
    @ViewChild('edit', { static: true })
    editTemplate!: TemplateRef<any>;
  
    @ViewChild('view', { static: true })
    viewTemplate!: TemplateRef<any>;
  
    @ViewChild('asignarAccesso', { static: true })
    asignarAccessoTemplate!: TemplateRef<any>;
  
    headerRequisitos: headerTable[] = [
      { name: 'Nombre documento', descripcion: 'nombre' },
      { name: 'Tipo de documento', descripcion: 'tipo de documento' },
    ];

    headerDocumentacion: headerTable[] = [
      { name: 'Nombre documento', descripcion: 'nombre' },
      { name: 'Tipo de documento', descripcion: 'tipo de documento' },
    ];
  
    data: showtabletRoles[] = [];
    dataModules: showtabletRoles[] = [];
    dataStatic: showtabletRoles[] = [];
    actionsRequisitos: actionTable[] = [
      { icon: 'visibility', id: 4, msg: 'Ver'},
      { icon: 'save_alt', id: 2, msg: 'Guardar'},
    ];
  
    actionsDocumentacion: actionTable[] = [
      { icon: 'visibility', id: 4, msg: 'Ver'},
      { icon: 'publish', id: 2, msg: 'Subir'},
    ];
  
    permmision_list: any = [
      {
        value: 1,
        label: 'Item 1',
        name: 'item1',
      },
      {
        value: 2,
        label: 'Item 2',
        name: 'item2',
      },
    ];
    permisions: showtabletRoles[] = [];
  
    title: string = '';
    detalle: string = '';
    action: string = '';
    addAccessos: boolean = false;
    moduloSelect = {
      descripcion: '',
      id: 0,
    };
  
    actions2: actionTable[] = [];
  
    title2 = '';


  constructor() {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.requisitosData.data = [
      { nombreDocumento: 'Documento 1', tipoDocumento: 'PDF' },
      { nombreDocumento: 'Documento 2', tipoDocumento: 'Word' }
    ];

    this.documentosData.data = [
      { nombreDocumento: 'Item 1', tipoDocumento: 'PDF' },
      { nombreDocumento: 'Item 2', tipoDocumento: 'Word' },
      { nombreDocumento: 'Item 3', tipoDocumento: 'Excel' }
    ];
  }

  verDocumento(documento: Documento): void {
    console.log('Ver documento:', documento);
  }

  descargarDocumento(documento: Documento): void {
    console.log('Descargar documento:', documento);
  }

  volver(): void {
    console.log('Volver a la pantalla anterior');
  }

  enviar(): void {
    console.log('Enviar solicitud');
  }

  handleAction(actionElement: any) {
    const documento: Documento = actionElement.data;
    
    if (actionElement.action === 'view') {
      this.verDocumento(documento);
    } else if (actionElement.action === 'dowland') { 
     this.descargarDocumento(documento);
    }
  }
}