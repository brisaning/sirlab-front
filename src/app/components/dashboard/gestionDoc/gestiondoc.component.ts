import { Component, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Solicitud } from 'src/app/models/solicitud';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DocManagementService } from 'src/app/services/docManagement/docManagement.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';

const ELEMENT_DATA: Solicitud[] = [];

@Component({
  selector: 'app-gestiondoc',
  templateUrl: './gestiondoc.component.html',
  styleUrls: ['./gestiondoc.component.scss'],
})
export class GestiondocComponent {
  AuthUserState = this.store.selectSnapshot(authsState);
  idUser = 0;
  nroSolicitud = null;
  fechaEnvio = "";
  nombreOrganizacion = null;
  tipoTramite = null;
  estadoSolicitud = null;
  usuario = null;
  tipoSolicitud = null;
  proceso = null;
  actividad = null;
  fechaLimite = '';
  idWorkFlow = 0;
  idUsuario = 0;
  idSolicitud = 0;
  idActividad = 0;
  idRol = 0;
  idRolNuevo = 0;
  idEstado = 0;
  diasProrroga = 0;
  agenda = null;
  observaciones = null;
  observacionesGenerales = '';
  asignacion = 0;
  agendamiento = 0;
  datoOEC = 0;
  solicitud = 0;
  diasAdic = 0;
  documentos = 0;
  orfeo = 0;
  documentosdeOEC = 0;
  veces = 0;
  idConfiguraFlujo = 0;
  cantidadParametros = 0;
  diasEvaluacion = 0;
  idPlantilla = 0;
  isSucess = false;
  messages = "";
  documentosOEC = null;
  documentosInternos = null;
  documentosOrfeo = null;
  usuariosReenviar = null;
  estadosNuevos = null;
  prorroga = 0;
  diasAplazamiento = 0;
  idestadoNuevo = 0;
  idusuarioNuevo = 0;
  messageGeneral!: string;
  action!: string;
  panelClass!: string;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalObs', { static: true })
  modalObsTemplate!: TemplateRef<any>;

  @ViewChild('modalFile', { static: true })
  modalFileTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  headers: headerTable[] = [
    { name: 'NO. SOLICITUD', descripcion: 'nroSolicitud' },
    { name: 'FECHA DE ENVIO', descripcion: 'fechaEnvio' },
    { name: 'NOMBRE ENTIDAD', descripcion: 'nombreOrganizacion' },
    { name: 'TIPO TRAMITE', descripcion: 'proceso' },
    { name: 'TIPO SOLICITUD', descripcion: 'tipoSolicitud' },
    { name: 'ESTADO', descripcion: 'estadoSolicitud' },
    { name: 'EVALUADORES', descripcion: 'usuario' },
    { name: 'FECHA LIMITE', descripcion: 'fechaLimite' },
  ];

  headersOEC: headerTable[] = [
    { name: 'NOMBRE DOCUMENTO', descripcion: 'descripcion' },
    { name: 'TIPO DOCUMENTO', descripcion: 'tipoDocumento' }
  ];

  headersVars: headerTable[] = [
    { name: 'VARIABLES', descripcion: 'solicitud' },
    { name: 'TIPO DE RESPONSABLE', descripcion: 'envio' },
    { name: 'RESPONSABLE', descripcion: 'entidad' }
  ];

  headersOrfeo: headerTable[] = [
    { name: 'DESCRIPCIÓN DEL OFICIO', descripcion: 'descripcion' },
    { name: 'NÚMERO DE RADICADO', descripcion: 'radicado' },
    { name: 'FECHA DE RADICADO', descripcion: 'tipoDocumento' },
    { name: 'TIPO DE DOCUMENTO', descripcion: 'tipoDocumento' }
  ];

  actions: actionTable[] = [{ icon: 'check_box_outline_blank', id: 8 }];
  actions2: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'delete', id: 3 }];
  actionsOEC: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'download', id: 11 }];
  actionsProcesoSolicitud: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'download', id: 11 }, { icon: 'publish', id: 12 }];
  actionsorfeo: actionTable[] = [{ icon: 'admin_neds', id: 13 }];

  options_tipo_solicitud: any[] = [];
  options_estados_nuevos: any[] = [];
  options_usuarios_reenviar: any[] = [];

  solicitudTable = ELEMENT_DATA;
  documentosdeOECTable: any[] = [];
  documentosdeOrfeoTable: any[] = [];
  documentosdeProcesoSolicitudTable: any[] = [];
  dataStatic: any[] = [];

  searchTerm = '';
  descripcionTipoSolicitud = '';

  constructor(
    private dialogService: DialogService,
    private store: Store,
    private docManagementService: DocManagementService,
    private generalHttpService: GeneralhttpService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.idUser = this.AuthUserState.result?.idUser;
    this.getAllWorkFlowbyUser(this.idUser);
  }

  ngOnInit() {
    this.getAllTipoSolicitudes();
  }

  onSearch() {
    this.solicitudTable = this.dataStatic.filter(
      (item: any) =>
        item.nroSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.tipoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.estadoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.nombreOrganizacion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onSearchSelect() {
    this.solicitudTable = this.dataStatic.filter(
      (item: any) =>
        item.tipoSolicitud.includes(this.descripcionTipoSolicitud)
    );
  }

  getAllWorkFlowbyUser(idUser: any) {
    this.docManagementService
      .getAllWorkFlowbyUser(idUser)
      .subscribe((response: any) => {
        if (!response.isSuccess) this.showMsg(response.messages, 'info', 'info');
        if (response.isSuccess) {
          this.solicitudTable = response.result;
          this.dataStatic = response.result;
        }
      });
  }

  showMsg(message: string, action: string, panelClass: string) {
    this.messageGeneral = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }

  asignAllSolicitud() {
    this.docManagementService
      .asignAllSolicitud(this.idUser)
      .subscribe((response: any) => {
        if (response.result) {
          console.log(response.result)
        }
      });
  }

  getAllTipoSolicitudes() {
    this.generalHttpService
      .getAllTipoSolicitudes()
      .subscribe((response: any) => {
        if (response) {
          this.options_tipo_solicitud = response;
          console.log(this.options_tipo_solicitud);
        }
      });
  }

  getSolicitudbyGestion(IdFlujoTrabajo: any, IdSolicitud: any, IdConfiguracionFlujo: any) {
    this.docManagementService
      .getSolicitudbyGestion(IdFlujoTrabajo, IdSolicitud, IdConfiguracionFlujo)
      .subscribe((response: any) => {
        if (response.result) {
          this.nroSolicitud = response.result.nroSolicitud;
          this.fechaEnvio = response.result.fechaEnvio;
          this.nombreOrganizacion = response.result.nombreOrganizacion;
          this.idEstado = response.result.idestado;
          this.estadoSolicitud = response.result.estadoSolicitud;
          this.usuario = response.result.usuario;
          this.fechaLimite = response.result.fechaLimite;
          this.idWorkFlow = response.result.idWorkFlow;
          this.idUsuario = response.result.idUsuario;
          this.idSolicitud = response.result.idSolicitud;
          this.observaciones = response.result.observaciones;
          this.idRol = response.result.idRol;
          this.asignacion = response.result.asignacion;
          this.agendamiento = response.result.agendamiento;
          this.datoOEC = response.result.datoOEC;
          this.solicitud = response.result.solicitud;
          this.diasAdic = response.result.diasAdic;
          this.documentos = response.result.documentos;
          this.orfeo = response.result.orfeo;
          this.veces = response.result.veces;
          this.idConfiguraFlujo = response.result.idConfiguraFlujo;
          this.idPlantilla = response.result.idPlantilla;
          this.diasProrroga = response.result.diasProrroga;
          this.tipoSolicitud = response.result.tipoSolicitud;
          this.proceso = response.result.proceso;
          this.idActividad = response.result.idActividad;
          this.actividad = response.result.actividad;
          this.observaciones = response.result.observaciones;
          this.documentosdeOEC = response.result.documentosdeOEC;
          this.documentosdeOECTable = response.result.documentosOEC;
          this.cantidadParametros = response.result.cantidadParametros;
          this.diasEvaluacion = response.result.diasEvaluacion;
          this.prorroga = response.result.prorroga;
          this.options_estados_nuevos = response.result.estadosNuevos;
          this.options_usuarios_reenviar = response.result.usuariosReenviar;
          this.agenda = response.result.agenda;
        }
      });
  }


  handleAction(event: any) {
    if (Action.noCheck === event.action) {
      this.actions.pop();
      this.actions.push({ icon: 'check_box', id: 9 });
      console.log(event);
      this.getSolicitudbyGestion(event.element.idWorkFlow, event.element.idSolicitud, event.element.idConfiguraFlujo)
    }
    if (Action.check === event.action) {
      this.actions.pop();
      this.actions.push({ icon: 'check_box_outline_blank', id: 8 });
      this.tipoSolicitud = null;
      this.proceso = null;
      this.actividad = null;
      this.observaciones = null;
      this.documentosdeOEC = 0;
      this.diasAdic = 0;
      this.agendamiento = 0;
      this.cantidadParametros = 0;
      this.documentosdeOECTable = [];
    }
  }

  // Método para enviar datos al servidor
  grabaWorkFlow() {
    const datos = {
      nroSolicitud: this.nroSolicitud,
      fechaEnvio: this.fechaEnvio,
      nombreOrganizacion: this.nombreOrganizacion,
      proceso: this.proceso,
      idestado: this.idEstado,
      idActividad: this.idActividad,
      actividad: this.actividad,
      idestadoNuevo: this.idestadoNuevo,
      estadoSolicitud: this.estadoSolicitud,
      usuario: this.usuario,
      tipoSolicitud: this.tipoSolicitud,
      fechaLimite: this.fechaLimite,
      idWorkFlow: this.idWorkFlow,
      idUsuario: this.idUsuario,
      idSolicitud: this.idSolicitud,
      observaciones: this.observacionesGenerales,
      idRol: this.idRol,
      asignacion: this.asignacion,
      agendamiento: this.agendamiento,
      datoOEC: this.datoOEC,
      solicitud: this.solicitud,
      diasAdic: this.diasAdic,
      documentos: this.documentos,
      orfeo: this.orfeo,
      documentosdeOEC: this.documentosdeOEC,
      veces: this.veces,
      idConfiguraFlujo: this.idConfiguraFlujo,
      cantidadParametros: this.cantidadParametros,
      diasEvaluacion: this.diasEvaluacion,
      idPlantilla: this.idPlantilla,
      isSucess: true,
      messages: this.messages,
      prorroga: this.prorroga,
      idusuarioNuevo: this.idusuarioNuevo,
      idRolNuevo: this.idRolNuevo,
      diasProrroga: this.diasProrroga,
      documentosOEC: this.documentosdeOECTable,
      documentosInternos: [],
      documentosOrfeo: [],
      usuariosReenviar: this.options_usuarios_reenviar,
      estadosNuevos: this.options_estados_nuevos,
      agenda: []
    };

    this.docManagementService.grabaWorkFlow(datos).subscribe(
      (respuesta: any) => {
        console.log('Solicitud POST exitosa', respuesta);
        this.router.navigate(['/dashboard/gestion-documental']);
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

  openModalCalendar() {
    this.openDialogWithTemplate(this.modalTemplate, '504px', '424px');
  }

  openModalObs() {
    this.openDialogWithTemplate(this.modalObsTemplate, '504px', '401px');
  }

  openModalLoadFiles() {
    this.openDialogWithTemplate(this.modalFileTemplate, '504px', '424px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
      //  console.log(res);
    });
  }
}
