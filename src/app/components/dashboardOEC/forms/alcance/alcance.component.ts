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

  yourHeaders: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matrizDescripcion' },
    { name: 'COMPONENTE', descripcion: 'componenteDescripcion' },
    { name: 'ACTIVIDAD', descripcion: 'actividadDescripcion' },
    { name: 'GRUPO', descripcion: 'grupoDescripcion' },
    { name: 'VARIABLE', descripcion: 'variableDescripcion' },
    { name: 'TÉCNICA', descripcion: 'tecnicaDescripcion' },
    { name: 'MÉTODO', descripcion: 'metodoDescripcion' },
    { name: 'VERSIÓN MÉTODO', descripcion: 'versionMetodo' },
    { name: 'EQUIPOS', descripcion: 'equiposMetodo' },
    { name: 'INTERVALO DE TRABAJO', descripcion: 'intervaloTrabajo' },
  ];

  // Alcance Autorizacion

  headersVariables: headerTable[] = [
    { name: 'Actividad', descripcion: 'actividad' },
    { name: 'Equipo', descripcion: 'equipo' },
    { name: 'Marca Equipo', descripcion: 'marcaEquipo' },
    { name: 'No. Serie', descripcion: 'numSerieEquipo' },
    { name: 'Marca Banco', descripcion: 'marcaBanco' },
    { name: 'No. Serie Banco', descripcion: 'numSerieBanco' },
    { name: 'Software Aplicacion', descripcion: 'software' },
  ];

  headersPersonal: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombre' },
    { name: 'Identificación', descripcion: 'identificacion' },
    { name: 'Cargo', descripcion: 'cargo' },
    { name: 'Experiencia', descripcion: 'experiencia' },
    { name: 'Formación Académica', descripcion: 'formacionAcademica' },
    { name: 'Curso Relacionado', descripcion: 'documentacion' },
  ];

  headersActividadesPersonal: headerTable[] = [
    { name: 'Actividad', descripcion: 'matrizDescripcion' },
    { name: 'Nombres', descripcion: 'nombre' },
    { name: 'Número Identificación Autorizado', descripcion: 'identificacion' },
    { name: 'Cargo', descripcion: 'cargo' },
    { name: 'Experiencia', descripcion: 'experiencia' },
    { name: 'Formación Académica', descripcion: 'formacionAcademica' },
    { name: 'Curso Relacionado', descripcion: 'documentacion' },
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

  ngOnInit(): void {
    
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
            if (response.result.length > 0) {
              this.yourData = response.result.map((element: any) => ({
                matrizDescripcion: element.matrizDescripcion,
                componenteDescripcion: element.componenteDescripcion,
                actividadDescripcion: element.actividadDescripcion,
                grupoDescripcion: element.grupoDescripcion,
                variableDescripcion: element.variableDescripcion,
                tecnicaDescripcion: element.tecnicaDescripcion,
                metodoDescripcion: element.metodoDescripcion,
                versionMetodo: element.versionMetodo,
                intervaloTrabajo: element.intervaloTrabajo,
                equiposMetodo: element.equiposMetodo
              }));
              this.dataStatic = [...this.yourData];
            }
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
            actividad: v.actividad,
            equipo: v.equipo,
            marcaEquipo: v.marcaEquipo,
            numSerieEquipo: v.numSerieEquipo,
            marcaBanco: v.marcaBanco,
            numSerieBanco: v.numSerieBanco,
            software: v.software
          }));

          this.dataPersonal = response.personal.map((p: any) => ({
            nombre: p.nombres,
            identificacion: p.identificacion,
            cargo: p.cargo,
            experiencia: p.experiencia,
            formacionAcademica: p.formacionAcademica,
            documentacion: p.curso
          }));

          this.dataActividadesPersonal = response.actividadPersonal.map((p: any) => ({
            matrizDescripcion: p.nombreActividad,
            nombre: p.nombres,
            identificacion: p.identificacion,
            cargo: p.cargo,
            experiencia: p.experiencia,
            formacionAcademica: p.formacionAcademica,
            documentacion: p.curso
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

  atras() {
    this.solicitudesSrv.setCurrentStep(4);
  }

  siguiente() {
    this.solicitudesSrv.setCurrentStep(6);
  }

}
