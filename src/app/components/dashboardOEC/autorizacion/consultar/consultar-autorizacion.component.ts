import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable } from 'src/app/core/models/general.model';

@Component({
  selector: 'app-consultar-autorizacion',
  templateUrl: './consultar-autorizacion.component.html',
  styleUrls: ['./consultar-autorizacion.component.scss']
})
export class ConsultarAutorizacionComponent {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @Input()
  data: any

  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'ACTIVIDAD', descripcion: 'actividad' },
    { name: 'MÉTODO', descripcion: 'metodo' },
    { name: 'CLASE DE EQUIPO', descripcion: 'claseEquipo' },
    { name: 'MARCA DEL EQUIPO', descripcion: 'marcaEquipo' },
    { name: 'NO. SERIE', descripcion: 'serie' },
    { name: 'MARCA DEL BANCO', descripcion: 'marcaBanco' },
    { name: 'UBICACIÓN SEDE', descripcion: 'ubicacionSede' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacion' },
  ];

  headerspersonalOperario: headerTable[] = [
    { name: 'NOMBRE', descripcion: 'nombre' },
    { name: 'IDENTIFICACIÓN', descripcion: 'identificacion' },
    { name: 'CARGO', descripcion: 'cargo' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacion' }
  ];

  headersactividadesPersonal: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizAct' },
    { name: 'COMPONENTE', descripcion: 'componenteAct' },
    { name: 'ACTIVIDAD', descripcion: 'actividadAct' },
    { name: 'NOMBRE', descripcion: 'nombreAct' },
    { name: 'IDENTIFICACIÓN', descripcion: 'identificacionAct' },
    { name: 'CARGO', descripcion: 'cargoAct' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacionAct' }
  ];
}
