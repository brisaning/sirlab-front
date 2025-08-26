import { Component, ViewChild, TemplateRef, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { ConsultarComponent } from 'src/app/components/dashboardOEC/miorganizacion/consultar/consultar.component';
import { ConsultarAcreditacionComponent } from '../../dashboardOEC/acreditacion/consultar/consultar-acreditacion.component';
import { ConsultarAutorizacionComponent } from '../../dashboardOEC/autorizacion/consultar/consultar-autorizacion.component';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { FileInputComponent } from 'src/app/shared/file-input/file-input.component';
import { Documentos, Solicitud } from 'src/app/models/solicitud';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DocManagementService } from 'src/app/services/docManagement/docManagement.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';
import { responseDate, responseHttp } from 'src/app/core/models/admin.model';
import { FormControl } from '@angular/forms';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Organizacion } from 'src/app/models/organizacion.interface';
import { firstValueFrom } from 'rxjs';

const ELEMENT_DATA: Solicitud[] = [];
const ELEMENT_DATA_DOCS: Documentos[] = [];


@Component({
  selector: 'app-gestiondoc',
  templateUrl: './gestiondoc.component.html',
  styleUrls: ['./gestiondoc.component.scss'],
})
export class GestiondocComponent {
  AuthUserState = this.store.selectSnapshot(authsState);
  dataOrg!: Organizacion;
  repreDatos!: any;
  dataSolicitudAc: any[] = [];
  dataSolicitudAu: any[] = [];
  idUser = 0;
  idorganizacion = 0;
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
  observaciones = null;
  observacionesGenerales = '';
  asignacion = 0;
  agendamiento = 0;
  datoOEC = 0;
  solicitud = 0;
  diasAdic = 0;
  showDiasAdicTotal = false;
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
  diasAdicionales = 0;
  diasAdicTomas = 0;
  diasAdicActa = 0;
  diasAdicObs = null;
  diasAdicOec = 0;
  diasAdicRad = null;
  diasAdicFecRad!: any;
  idestadoNuevo = 0;
  idusuarioNuevo = 0;
  messageGeneral!: string;
  action!: string;
  panelClass!: string;
  isLoading: boolean = false;
  
  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild(ConsultarComponent)
  consultarComp!: ConsultarComponent;

  @ViewChild(ConsultarAcreditacionComponent)
  consultarAcComp!: ConsultarAcreditacionComponent;

  @ViewChild(ConsultarAutorizacionComponent)
  consultarAuComp!: ConsultarAutorizacionComponent;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild(FileInputComponent)
  fileInputComp!: FileInputComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalVerDatosOec', { static: true })
  modalDatosOecTemplate!: TemplateRef<any>;

  @ViewChild('modalVerSolicitudAc', { static: true })
  modalVerSolicitudAcTemplate!: TemplateRef<any>;

  @ViewChild('modalVerSolicitudAu', { static: true })
  modalVerSolicitudAuTemplate!: TemplateRef<any>;

  @ViewChild('modalAgenda', { static: true })
  modalAgendaTemplate!: TemplateRef<any>;

  @ViewChild('modalObs', { static: true })
  modalObsTemplate!: TemplateRef<any>;

  @ViewChild('modalFile', { static: true })
  modalFileTemplate!: TemplateRef<any>;

  @ViewChild('modalDiasAdic', { static: true })
  modalDiasAdicTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  headers: headerTable[] = [
    { name: 'NO. SOLICITUD', descripcion: 'nroSolicitud' },
    { name: 'FECHA DE ENVIO', descripcion: 'fechaEnvio' },
    { name: 'NOMBRE ENTIDAD', descripcion: 'nombreOrganizacion' },
    { name: 'TIPO TRAMITE', descripcion: 'proceso' },
    { name: 'TIPO SOLICITUD', descripcion: 'tipoSolicitud' },
    { name: 'ESTADO', descripcion: 'estadoSolicitud' },
    { name: 'EVALUADORES', descripcion: 'usuario' },
    { name: 'FECHA LIMITE', descripcion: 'fechaLimite' }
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
    { name: 'FECHA DE RADICADO', descripcion: 'fechaRadicado' },
    { name: 'TIPO DE DOCUMENTO', descripcion: 'tipoDocumento' }
  ];

  actions: actionTable[] = [{ icon: 'check_box_outline_blank', id: 8 }];
  actions2: actionTable[] = [{ icon: 'edit', id: 2, msg: 'Editar' }, { icon: 'delete', id: 3, msg: 'Eliminar' }];
  actionsOEC: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'download', id: 11 }];
  actionsProcesoSolicitud: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'download', id: 11 }, { icon: 'publish', id: 12 }];
  actionsOrfeo: actionTable[] = [{ icon: 'calendar_today', id: 2 }];

  options_tipo_solicitud: any[] = [];
  options_estados_nuevos: any[] = [];
  options_usuarios_reenviar: any[] = [];
  // Definir un FormControl para el mat-select-multiple
  selectedOptionsUsuarios = new FormControl();

  solicitudTable = ELEMENT_DATA;
  documentosdeOECTable = ELEMENT_DATA_DOCS;
  documentosdeOECTableStatic = ELEMENT_DATA_DOCS;
  documentosdeOrfeoTable = ELEMENT_DATA_DOCS;
  documentosdeProcesoSolicitudTable = ELEMENT_DATA_DOCS;
  agendaTable: any[] = [];
  dataStatic = ELEMENT_DATA;
  elementDoc!: any;
  noRadicado!: number;
  fechaRadicado!: any;
  fechaDesde!: any;
  fechaHasta!: any;
  tipoVisita!: string;

  searchTerm = '';
  searchTermOEC = '';
  descripcionTipoSolicitud = '';
  msn1DiasAdic = '';
  msn2DiasAdic = '';
  msn3DiasAdic = '';
  msn4DiasAdic = '';
  retirarDias = false;

  constructor(
    private dialogService: DialogService,
    private store: Store,
    private docManagementService: DocManagementService,
    private solicitudesSrv: SolicitudesService,
    private generalHttpService: GeneralhttpService,
    private snackbarService: SnackbarService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {
    this.idUser = this.AuthUserState.result?.idUser;
    this.getAllWorkFlowbyUser(this.idUser);
  }

  ngOnInit() {
    this.getAllTipoSolicitudes();
  }

  onSearch(type: number) {
    if (type == 0) {
      this.solicitudTable = this.dataStatic.filter(
        (item: any) =>
          item.nroSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          item.tipoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          item.estadoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          item.nombreOrganizacion.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    if (type == 1) {
      this.documentosdeOECTable = this.documentosdeOECTableStatic.filter(
        (item: any) =>
          item.descripcion.toLowerCase().includes(this.searchTermOEC.toLowerCase()) ||
          item.tipoDocumento.toLowerCase().includes(this.searchTermOEC.toLowerCase())
      );
    }
  }

  resetSearch(type: number) {
    if (type == 0) {
      this.searchTerm = '';
      this.solicitudTable = this.dataStatic;
    }
    if (type == 1) {
      this.searchTermOEC = '';
      this.documentosdeOECTable = this.documentosdeOECTableStatic;
    }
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
        if (!response.isSuccess) {
          this.showMsg(response.messages, 'info', 'info');
          this.isLoading = true;
        }
        if (response.isSuccess) {
          this.solicitudTable = response.result;
          this.dataStatic = response.result;
          this.isLoading = true;
        }
      });
  }

  showMsg(message: string, action: string, panelClass: string) {
    this.messageGeneral = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios
    this.snackbar.message = message;
    this.snackbar.action = action;
    this.snackbar.panelClass = panelClass;
    this.snackbar.openSuccessSnackBar();
  }

  asignAllSolicitud() {
    this.docManagementService
      .asignAllSolicitud(this.idUser)
      .subscribe((response: any) => {
        if (response.result) {
          if (response.messages = 'Proceso realizado éxitosamente.') {
            this.showMsg('Se ha asignado correctamente al responsable para la evaluación de la solicitud.', 'info', 'info');
            location.reload();
          } else {
            this.showMsg(response.messages, 'info', 'info');
          }
        }
      });
  }

  getAllTipoSolicitudes() {
    this.generalHttpService
      .getAllTipoSolicitudes()
      .subscribe((response: any) => {
        if (response) {
          this.options_tipo_solicitud = response;
        }
      });
  }

  async paso1_1() {
    try {
      const data: any = await firstValueFrom(
        this.solicitudesSrv.ObtenerOrganizacionPaso1(this.idorganizacion)
      );
  
      if (data !== undefined) {
        if (data.isSuccess) {
          this.dataOrg = data.result;
        }
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    } catch (error) {
      this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
    }
  }

  async  ObtenerRepresentanteOrganizacion() {
    if (this.idorganizacion === 0) {
      return;
    }

    try {
      const resp: any = await firstValueFrom(
        this.solicitudesSrv.ObtenerRepresentanteOrganizacion(this.idorganizacion)
      );
  
      if (!resp.isSuccess) {
        this.snackbarService.open(resp.messages, 'Error', 'error');
        return;
      }
  
      this.repreDatos = resp.result;
      console.log(this.repreDatos);
    } catch (error) {
      console.error('Error al obtener representante:', error);
      this.snackbarService.open('Error al obtener representante', 'Error', 'error');
    }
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
          this.idorganizacion = response.result.idorganizacion;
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
          this.documentosdeOEC = response.result.documentosdeOEC;
          this.documentosdeOECTable = response.result.documentosOEC;
          this.documentosdeOECTableStatic = response.result.documentosOEC;
          this.documentosdeOrfeoTable = response.result.documentosOrfeo;
          this.documentosdeProcesoSolicitudTable = response.result.documentosInternos;
          this.cantidadParametros = response.result.cantidadParametros;
          this.diasEvaluacion = response.result.diasEvaluacion;
          this.prorroga = response.result.prorroga;
          this.options_estados_nuevos = response.result.estadosNuevos;
          this.agendaTable = response.result.agenda;
          this.diasAdicTomas = response.result.diasAdicTomas;
          this.diasAdicActa = response.result.diasAdicActa;
          this.diasAdicObs = response.result.diasAdicObs;
          this.diasAdicOec = response.result.diasAdicOec;
          this.diasAdicRad = response.result.diasAdicRad;
          this.diasAdicFecRad = response.result.diasAdicFecRad;
        }
      });
  }

  getUsuariosReenviar() {
    //alert('Estamos consultando los usuarios a reenviar, espera unos 5 a 10 segundos');
    this.docManagementService.getUsuariosReenviar(this.idActividad, this.idRol, this.idEstado, this.idestadoNuevo,this.idSolicitud).subscribe((response: responseHttp) => {
      this.options_usuarios_reenviar = response.result;
    })
    this.docManagementService.getDocumentosOrFeoByStatus(this.idestadoNuevo).subscribe((response: responseHttp) => {
      this.documentosdeOrfeoTable = response.result;
      this.cdr.detectChanges();
    })
    
  }

  // Función para manejar el clic en un checkbox
  toggleCheckbox(idWorkFlow: any, idSolicitud: any, idConfiguraFlujo: any): void {
    this.getSolicitudbyGestion(idWorkFlow, idSolicitud, idConfiguraFlujo)
  }

  // Función para traer fecha hasta en agendamiento
  buscaUltimaFecha() {
    this.docManagementService.buscaUltimaFecha(this.fechaDesde, this.diasEvaluacion).subscribe((response: responseDate) => {
      const date = new Date(response.result.fecharesponse);
      const month = date.getMonth();
      const year = date.getFullYear();
      const day = date.getDay();
      const fechaHastaFormat = new Date(year, month, day);
      this.fechaHasta = fechaHastaFormat;
    })
  }


  handleAction(event: any) {
    if (Action.see == event.action || Action.download == event.action) {
      const base64Pdf = event.element.docBase64; // assuming this is a base64 string of a PDF
      const pdfData = `data:application/pdf;base64,${base64Pdf}`;

      // Open in new tab
      const newTab = window.open();
      if (newTab) {
        newTab.document.write(
          `<iframe width="100%" height="100%" src="${pdfData}" frameborder="0" allowfullscreen></iframe>`
        );
        newTab.document.title = "PDF Viewer";
      }

      let indiceAReemplazar = this.documentosdeOECTable.indexOf(event.element);
      if (indiceAReemplazar !== -1) {
        event.element.hecho = 1;
        this.documentosdeOECTable.splice(indiceAReemplazar, 1, event.element);
      }
    }
    if (Action.upload == event.action) {
      if (event.element.yagrabado == 1) {
      }
      this.elementDoc = event.element;
      this.openDialogWithTemplate(this.modalFileTemplate, '424px', '504px');
    }
  }

  // Método para enviar datos al servidor
  grabaWorkFlow() {

    // Acceder a los valores seleccionados
    const selectedValues = this.selectedOptionsUsuarios.value;
    if (this.idestadoNuevo === 0) {
      this.showMsg("Debes seleccionar un Estado y Enviar a", 'info', 'info');
    } else {
      if (this.retirarDias === true) {
        this.diasAdicionales = -this.diasAdicionales;
        
      }
      const fechaDaysAdicFormat = this.diasAdicFecRad==undefined ? this.diasAdicFecRad.toISOString():null;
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
        diasAdicionales: this.diasAdicionales,
        diasAdicTomas: this.diasAdicTomas,
        diasAdicActa: this.diasAdicActa,
        diasAdicObs: this.diasAdicObs,
        diasAdicOec: this.diasAdicOec,
        diasAdicRad: this.diasAdicRad,
        diasAdicFecRad: fechaDaysAdicFormat,
        idPlantilla: this.idPlantilla,
        isSucess: true,
        messages: this.messages,
        prorroga: this.prorroga,
        idusuarioNuevo: 0,
        idRolNuevo: this.idRolNuevo,
        diasProrroga: this.diasProrroga,
        documentosOEC: this.documentosdeOECTable,
        documentosInternos: this.documentosdeProcesoSolicitudTable,
        documentosOrfeo: this.documentosdeOrfeoTable,
        usuariosReenviar: selectedValues,
        estadosNuevos: this.options_estados_nuevos,
        agenda: this.agendaTable,
        idUsuarioEvaluador: 0
      };
      // SOLICITUD NEGADA
      if(this.idestadoNuevo == 4){
        datos.documentosOrfeo = datos.documentosOrfeo.length >= 1 ? [datos.documentosOrfeo[0]] : [];
      }
      // SOLICITUD DEVUELTA
      if(this.idestadoNuevo == 36){
        datos.documentosOrfeo = [];
      }
      // REVIISON DE DOCUMENTACION
      if(this.idestadoNuevo == 2 && selectedValues && selectedValues.length >= 1){
        datos.idUsuarioEvaluador = selectedValues[0].idUsuario;
      }

      datos.documentosInternos = datos.documentosInternos.map((x) => {x.yagrabado = 0; return x;});
      this.docManagementService.grabaWorkFlow(datos).subscribe({
        next: (respuesta: any) => {
          if (respuesta.messages = 'Proceso realizado éxitosamente.') {
            
          this.showMsg(respuesta.messages, 'info', 'info');
          location.reload();
            } else {
            this.showMsg(respuesta.messages, 'info', 'info');
          }
        },
        error: (error) => {
          console.error('Error en la solicitud POST', error);
        }
      }
      );
    }
  }

  // Método para asignar responsables automaticamente
  agendamientoAutomatico() {
    const datos = {
      fechainic: this.fechaDesde,
      fechafin: this.fechaHasta,
      idSolicitud: this.idSolicitud,
      tipodeVisita: this.tipoVisita
    };

    this.docManagementService.agendamientoAutomatico(datos).subscribe(
      (respuesta: any) => {
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

  // Método para consultar solicitud acreditación
  obtenerAcreditacionResumen() {
    this.docManagementService.obtenerAcreditacionResumen(this.idSolicitud).subscribe(
      (respuesta: any) => {
        this.dataSolicitudAc = respuesta.result;
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

  // Método para consultar solicitud autorización
  obtenerAutorizacionResumen() {
    this.docManagementService.obtenerAutorizacionResumen(this.idSolicitud).subscribe(
      (respuesta: any) => {
        this.dataSolicitudAu = respuesta.result;
      },
      (error) => {
        console.error('Error en la solicitud POST', error);
      }
    );
  }

  async openModalVerDatosOec() {
    await this.paso1_1();
    await this.ObtenerRepresentanteOrganizacion();
    this.cdr.detectChanges();
    this.openDialogWithTemplate(this.modalDatosOecTemplate, '980px', '1020px');
  }

  openModalVerSolicitud() {
    if (this.proceso == 'SOLICITUD DE ACREDITACION') {
      this.obtenerAcreditacionResumen();
      this.openDialogWithTemplate(this.modalVerSolicitudAcTemplate, '720px', '1298px');
    } else {
      this.obtenerAutorizacionResumen();
      this.openDialogWithTemplate(this.modalVerSolicitudAuTemplate, '720px', '1298px');
    }
  }

  openModalObs() {
    this.openDialogWithTemplate(this.modalObsTemplate, '401px', '504px');
  }

  openModalAgenda() {
    this.openDialogWithTemplate(this.modalAgendaTemplate, '1040px', '970px');
  }

  openModalDiasAdic(op: number) {
    if (op == 0) {
      this.msn1DiasAdic = 'adicionar';
      this.msn2DiasAdic = 'la adición';
      this.msn3DiasAdic = 'deben agregarse a';
      this.msn4DiasAdic = 'ADICIÓN NECESARIA';
      this.retirarDias = false;
    }
    if (op == 1) {
      this.msn1DiasAdic = 'retirar';
      this.msn2DiasAdic = 'el retiro';
      this.msn3DiasAdic = 'se retiran de';
      this.msn4DiasAdic = 'RETIRO NECESARIO';
      this.retirarDias = true;
    }
    this.openDialogWithTemplate(this.modalDiasAdicTemplate, '804px', '764px');
  }

  sumDias() {
    this.diasAdicionales = this.diasAdicTomas + this.diasAdicActa + this.diasAdicOec;
  }

  deleteDays() {
    this.showDiasAdicTotal = false;
    this.diasAdicionales = 0;
    this.diasAdicTomas = 0;
    this.diasAdicActa = 0;
    this.diasAdicOec = 0;
    this.diasAdicObs = null;
    this.diasAdicFecRad = null;
  }

  addDiasAdicTotal() {
    this.showDiasAdicTotal = true;
  }

  openModalAddRadicado(e: any) {
    if (e.element.yagrabado == 1) {
    }
    this.elementDoc = e.element;
    this.openDialogWithTemplate(this.modalTemplate, '444px', '544px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '424px',
    width = '504px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  addRadicado() {
    let indiceAReemplazar = this.documentosdeOrfeoTable.indexOf(this.elementDoc);

    if (indiceAReemplazar !== -1) {
      this.elementDoc.radicado = this.noRadicado;
      const fechaFormateada = this.fechaRadicado.toISOString();
      this.elementDoc.fechaRadicado = fechaFormateada;
      this.elementDoc.hecho = 1;
      this.documentosdeOrfeoTable.splice(indiceAReemplazar, 1, this.elementDoc);
      this.elementDoc = null;
    }
  }

  handleFileChange(base64File: string, namefile = '') {
    let indiceAReemplazar = this.documentosdeProcesoSolicitudTable.indexOf(this.elementDoc);

    if (indiceAReemplazar !== -1) {
      this.elementDoc.docBase64 = base64File;
      this.elementDoc.hecho = 0;
      this.documentosdeProcesoSolicitudTable.splice(indiceAReemplazar, 1, this.elementDoc);
      //this.elementDoc = null;
    }
  }

  addFileProcesoSolicitud() {
    this.showMsg("Adjunto modificado exitosamente", 'info', 'info');
  }
}
