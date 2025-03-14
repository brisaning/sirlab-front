import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { actionTable, headerTable } from 'src/app/core/models/general.model';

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

  headerRequisitos: headerTable[] = [
    { name: 'Nombre documento', descripcion: 'nombreDocumento' },
    { name: 'Tipo de documento', descripcion: 'tipoDocumento' }
  ];

  headerDocumentacion: headerTable[] = [
    { name: 'Nombre documento', descripcion: 'nombreDocumento' },
    { name: 'Tipo de documento', descripcion: 'tipoDocumento' }
  ];

  actionsRequisitos: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Ver' },
    { icon: 'save_alt', id: 2, msg: 'Guardar' }
  ];

  actionsDocumentacion: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Ver' },
    { icon: 'publish', id: 2, msg: 'Subir' }
  ];

  data: Documento[] = [];

  constructor() {}

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.requisitosData.data = [
      { nombreDocumento: 'Item1', tipoDocumento: 'PDF' }
    ];

    this.documentosData.data = [
      { nombreDocumento: 'Item1', tipoDocumento: 'PDF' },
      { nombreDocumento: 'Item1', tipoDocumento: 'Word' },
      { nombreDocumento: 'Item1', tipoDocumento: 'Excel' },
      { nombreDocumento: 'Item1', tipoDocumento: 'PDF' },
      { nombreDocumento: 'Item1', tipoDocumento: 'Word' }
    ];
    
    this.data = this.documentosData.data;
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
    } else if (actionElement.action === 'download') {
      this.descargarDocumento(documento);
    }
  }
}