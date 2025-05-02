import { Component, Input, ViewChild } from '@angular/core';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable } from 'src/app/core/models/general.model';

@Component({
  selector: 'app-consultar-acreditacion',
  templateUrl: './consultar-acreditacion.component.html',
  styleUrls: ['./consultar-acreditacion.component.scss']
})

export class ConsultarAcreditacionComponent {
  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;
  @Input()
  data: any

  headers: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'COMPONENTE', descripcion: 'componente' },
    { name: 'ACTIVIDAD', descripcion: 'actividad' },
    { name: 'GRUPO', descripcion: 'grupo' },
    { name: 'VARIABLE', descripcion: 'variables' },
    { name: 'TÉCNICA', descripcion: 'tecnica' },
    { name: 'MÉTODO', descripcion: 'metodo' },
    { name: 'VERSIÓN MÉTODO', descripcion: 'versionMetodo' },
    { name: 'INTERVALO DE TRABAJO', descripcion: 'intervalo' },
    { name: 'TIPO DE SOLICITUD', descripcion: 'tiposolicitud' }
  ];

  headersTh: headerTable[] = [
    { name: 'NOMBRE', descripcion: 'nombre' },
    { name: 'CARGO AUTORIZADO', descripcion: 'cargo' },
    { name: 'FECHA AUTORIZACIÓN', descripcion: 'fechaAutorizacion' }
  ];

  downloadBase64File() {
    const base64 = this.data.firma.documentoSolicitud;
  

    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
  
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
  
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });
  
    // Create download link
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'solicitud-acreditacion.pdf'; // Set desired file name
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
  }
}
