import { Component, Input, OnInit, ViewChild } from '@angular/core';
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
export class AlcanceComponent implements OnInit {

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

  @Input()
  tipoSolicitud!: number;

  constructor(
    private parametersService: ParametersService,
    private solicitudesSrv: SolicitudesService,
  ) {
  }

  ngOnInit(): void {
    this.solicitudesSrv.setFormValidity(false);
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.getAllMatriz();
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 5) {
        this.solicitudesSrv.setStepFinish(5);
      }
    });
  }

  getAllMatriz() {

    this.solicitudesSrv.setFormValidity(true);
    this.solicitudesSrv.setbtnFInalPaso1(true);
    this.parametersService
      .getMatrizLaboratorioSolicitud(this.idSolicitud )
      .subscribe((response: any) => {
        if (response.result) {
          this.yourData = response.result.map((element: any) => {

            return {
              matrizDescripcion: element.matrizDescripcion,
              componenteDescripcion: element.componenteDescripcion,
              actividadDescripcion: element.actividadDescripcion,
              grupoDescripcion: element.grupoDescripcion,
              variableDescripcion: element.variableDescripcion,
              tecnicaDescripcion: element.tecnicaDescripcion,
              metodoDescripcion: element.metodoDescripcion,
              versionMetodo: element.versionMetodo,
              intervaloTrabajo: element.intervaloTrabajo
            };
          });
          this.dataStatic = this.yourData;
        }
      });
  }

  handleAction(actionElement: any) {

  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .GetMatrizLaboratorio(isSol, 1)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.yourData = data.result;
        } else {

        }
      });
  }
  onSearch() {
    this.yourData = this.dataStatic.filter((item: any) =>
      (item.matrizDescripcion ? item.matrizDescripcion.toLowerCase() : '').includes(this.searchTerm.toLowerCase()) ||
      (item.componenteDescripcion ? item.componenteDescripcion.toLowerCase() : '').includes(this.searchTerm.toLowerCase()) ||
      (item.actividadDescripcion ? item.actividadDescripcion.toLowerCase() : '').includes(this.searchTerm.toLowerCase())
    );
    this.tableComp.cargeData();
  }
  
  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.matrizDescripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  atras(){
    this.solicitudesSrv.setCurrentStep(4);
  }

  siguiente(){
    this.solicitudesSrv.setCurrentStep(6);
  }

}
