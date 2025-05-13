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
  
  // Alcance Autorizacion

  headersVariables: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
    { name: 'CLASE DE EQUIPO', descripcion: 'claseEquipo' },
    { name: 'MARCA DEL EQUIPO', descripcion: 'marcaEquipo' },
    { name: 'NO. SERIE', descripcion: 'numeroSerie' },
    { name: 'MARCA DEL BANCO', descripcion: 'marcaBanco' },
    { name: 'UBICACIÓN/SEDE', descripcion: 'ubicacionSede' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacion' },
  ];

  headersPersonal: headerTable[] = [
    { name: 'NOMBRE', descripcion: 'nombre' },
    { name: 'IDENTIFICACIÓN', descripcion: 'identificacion' },
    { name: 'CARGO', descripcion: 'cargo' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacion' },
  ];

  headersActividadesPersonal: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'NOMBRE', descripcion: 'nombre' },
    { name: 'IDENTIFICACIÓN', descripcion: 'identificacion' },
    { name: 'CARGO', descripcion: 'cargo' },
    { name: 'DOCUMENTACIÓN', descripcion: 'documentacion' },
  ];

  dataVariables: any[] = [];
  dataPersonal: any[] = [];
  dataActividadesPersonal: any[] = [];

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
    if (this.tipoSolicitud === 2) {
    this.getAlcanceAutorizacion(); 
  } else {
    this.getAllMatriz();
  }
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
      .getMatrizLaboratorioSolicitud(this.idSolicitud)
    .subscribe((response: any) => {
      if (response.result) {
        if (this.tipoSolicitud === 2) {
          // Caso AUTORIZACIÓN: divide datos en tres grupos
          this.dataVariables = response.result.filter((item: any) => item.tipoTabla === 'variables');
          this.dataPersonal = response.result.filter((item: any) => item.tipoTabla === 'personal');
          this.dataActividadesPersonal = response.result.filter((item: any) => item.tipoTabla === 'actividadesPersonal');
        } else {
          // Caso ACREDITACIÓN: una sola tabla
          this.yourData = response.result.map((element: any) => ({
            matrizDescripcion: element.matrizDescripcion,
            componenteDescripcion: element.componenteDescripcion,
            actividadDescripcion: element.actividadDescripcion,
            grupoDescripcion: element.grupoDescripcion,
            variableDescripcion: element.variableDescripcion,
            tecnicaDescripcion: element.tecnicaDescripcion,
            metodoDescripcion: element.metodoDescripcion,
            versionMetodo: element.versionMetodo,
            intervaloTrabajo: element.intervaloTrabajo
          }));
          this.dataStatic = this.yourData;
        }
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

  getAlcanceAutorizacion() {
    this.solicitudesSrv
      .getAlcanceAutorizacion(parseInt(this.idSolicitud))
      .subscribe((response) => {
        if (response) {
          this.dataVariables = response.variables.map((v: any) => ({
            matrizDescripcion: v.actividad,
            componenteDescripcion: '',
            actividadDescripcion: '',
            metodoDescripcion: '',
            claseEquipo: v.equipo,
            marcaEquipo: v.marcaEquipo,
            numeroSerie: v.numSerieEquipo,
            marcaBanco: v.marcaBanco,
            ubicacionSede: v.numSerieBanco,
            documentacion: v.software,
          }));

          this.dataPersonal = response.personal.map((p: any) => ({
            nombre: p.nombres,
            identificacion: p.identificacion,
            cargo: p.cargo,
            documentacion: p.curso,
          }));

          this.dataActividadesPersonal = response.personal.map((p: any) => ({
            matrizDescripcion: '',
            componenteDescripcion: '',
            actividadDescripcion: '',
            nombre: p.nombres,
            identificacion: p.identificacion,
            cargo: p.cargo,
            documentacion: p.formacionAcademica,
          }));
        }
      });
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
