import { Component, ViewChild, TemplateRef } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { ParametroAcreditacion, ApiResponseAcreditacion } from '../../../models/parameters';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { Action } from 'src/app/core/const/action';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DocManagementService } from 'src/app/services/docManagement/docManagement.service';


const ELEMENT_DATA: ParametroAcreditacion[] = [];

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
  fechaLimite = "";
  idWorkFlow = 0;
  idUsuario = 0;
  idSolicitud = 0;
  observaciones = null;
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
    { name: 'NO. SOLICITUD', descripcion: 'solicitud' },
    { name: 'FECHA DE ENVIO', descripcion: 'envio' },
    { name: 'NOMBRE ENTIDAD', descripcion: 'entidad' },
    { name: 'TIPO TRAMITE', descripcion: 'tramite' },
    { name: 'TIPO SOLICITUD', descripcion: 'tsolicitud' },
    { name: 'ESTADO', descripcion: 'estado' },
    { name: 'EVALUADORES', descripcion: 'eval' },
    { name: 'FECHA LIMITE', descripcion: 'limit' },
  ];

  headersVars: headerTable[] = [
    { name: 'VARIABLES', descripcion: 'solicitud' },
    { name: 'TIPO DE RESPONSABLE', descripcion: 'envio' },
    { name: 'RESPONSABLE', descripcion: 'entidad' }
  ];

  actions: actionTable[] = [{ icon: 'check_circle', id: 1 }];
  actions2: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'delete', id: 3 }];

  solicitudTable = ELEMENT_DATA;

  constructor(
    private dialogService: DialogService,
    private store: Store,
    private docManagementService: DocManagementService
  ) {
    this.idUser = this.AuthUserState.result?.idUser;
    this.getAllWorkFlowbyUser(this.idUser);
  }

  getAllWorkFlowbyUser(idUser: any) {
    this.docManagementService
      .getAllWorkFlowbyUser(idUser)
      .subscribe((response: any) => {
        if (response.result) {
          console.log(response.result)
          this.nroSolicitud = response.result.nroSolicitud;
          this.fechaEnvio = response.result.fechaEnvio;
          this.nombreOrganizacion = response.result.nombreOrganizacion;
          this.tipoTramite = response.result.tipoTramite;
          this.estadoSolicitud = response.result.estadoSolicitud;
          this.usuario = response.result.usuario;
          this.tipoSolicitud = response.result.tipoSolicitud;
          this.fechaLimite = response.result.fechaLimite;
          this.idWorkFlow = response.result.idWorkFlow;
          this.idUsuario = response.result.idUsuario;
          this.idSolicitud = response.result.idSolicitud;
          this.observaciones = response.result.observaciones;
          this.asignacion = response.result.asignacion;
          this.agendamiento = response.result.asignacion;
          this.datoOEC = response.result.datoOEC;
          this.solicitud = response.result.solicitud;
          this.diasAdic = response.result.diasAdic;
          this.documentos = response.result.documentos;
          this.orfeo = response.result.orfeo;
          this.documentosdeOEC = response.result.documentosdeOEC;
          this.veces = response.result.veces;
          this.idConfiguraFlujo = response.result.idConfiguraFlujo;
          this.cantidadParametros = response.result.cantidadParametros;
          this.diasEvaluacion = response.result.diasEvaluacion;
          this.idPlantilla = response.result.idPlantilla;
          this.isSucess = response.result.isSuccess;
          this.messages = response.result.messages;
          this.documentosOEC = response.result.documentosOEC;
          this.documentosInternos = response.result.documentosInternos;
          this.documentosOrfeo = response.result.documentosOrfeo;
          this.usuariosReenviar = response.result.usuariosReenviar;
          this.estadosNuevos = response.result.estadosNuevos;
        }
      });
  }


  handleAction(event: any) {
    if (Action.create === event.action) {
      console.log('add');
    }
    if (Action.delete === event.action) {
      console.log('elim');
    }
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
