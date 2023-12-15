import { Component, Input, ViewChild } from '@angular/core';
import { headerTable } from 'src/app/core/models/general.model';
import { ApiResponseAcreditacion } from 'src/app/models/parameters';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-alcance',
  templateUrl: './alcance.component.html',
  styleUrls: ['./alcance.component.scss']
})
export class AlcanceComponent {

  @Input()
  idSolicitud!: string;


  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  yourHeaders:headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
    { name: 'VERSIÓN MÉTODO', descripcion: 'versionMetodo' },
    { name: 'INTERVALO DE TRABAJO', descripcion: 'intervaloTrabajo' },
  ];
  yourData: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [];

  searchTerm = '';


  constructor(
    private parametersService: ParametersService,
    private solicitudesSrv: SolicitudesService,
  ) {
    this.getAllMatriz();
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
  }

  getAllMatriz() {
    let idSol = parseInt(this.idSolicitud );
    idSol = 1;
    this.parametersService
      .getAllParametros()
      .subscribe((response: ApiResponseAcreditacion) => {
        console.log(response.result.items[0]);
        if (response.result.items) {
          this.yourData = response.result.items.map((element) => {
            return {
              idParametrosAcreditacion: element.idParametrosAcreditacion,
              idMatriz: element.idMatriz,
              matrizDescripcion: element.matrizDescripcion,
              idComponente: element.idComponente,
              componenteDescripcion: element.componenteDescripcion,
              idActividad: element.idActividad,
              actividadDescripcion: element.actividadDescripcion,
              idGrupo: element.idGrupo,
              grupoDescripcion: element.grupoDescripcion,
              idVariable: element.idVariable,
              variableDescripcion: element.variableDescripcion,
              idTecnica: element.idTecnica,
              tecnicaDescripcion: element.tecnicaDescripcion,
              idMetodo: element.idMetodo,
              metodoDescripcion: element.metodoDescripcion,
              idTipoSolicitud: element.idTecnica,
              intervaloTrabajo: element.intervaloTrabajo,
              versionMetodo: element.versionMetodo
            };
          });
          this.dataStatic = this.yourData;
        }
      });
  }

  handleAction(actionElement: any) {

  }

  onSearch() {
    //console.log( this.dataStatic);
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
