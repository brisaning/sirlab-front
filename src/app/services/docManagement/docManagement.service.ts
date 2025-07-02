import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { responseDate, responseHttp } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment';
@Injectable({
  providedIn: 'root',
})
export class DocManagementService {
  private apiUrl = environment.urlFlujoTrabajo;
  private apiUrlOEC = environment.urlBaseSolicitud;

  constructor(private http: HttpClient) { }

  getAllWorkFlowbyUser(idUser: any) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetallWorkFlowbyUser/${idUser}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getSolicitudbyGestion(IdFlujoTrabajo: any, IdSolicitud: any, IdConfiguracionFlujo: any) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetSolicitudbyGestion/${IdFlujoTrabajo}/${IdSolicitud}/${IdConfiguracionFlujo}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  asignAllSolicitud(idUsuario: any) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/AsignAllSolicitud/${idUsuario}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  grabaWorkFlow(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}FlujoTrabajo/GrabaWorkflow`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getDocumentosOrFeoByStatus(data: any) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetDocumentosOrFeoByStatus/${data}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  buscaUltimaFecha(fechaIni: string, cantidadDias: number) {
    return this.http
      .get<responseDate>(`${this.apiUrl}FlujoTrabajo/BuscaUltimaFecha/${fechaIni}/${cantidadDias}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  agendamientoAutomatico(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}FlujoTrabajo/AgendamientoAutomatico`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAllLider() {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetAllLider`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAllOrganizaciones() {
    return this.http
      .get<responseHttp>(`${this.apiUrlOEC}Organizacion/GetAllOrganizaciones`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAgenda(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetAgenda`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getNoLaboral() {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetNoLaboral`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  insertNoLaboral(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}FlujoTrabajo/InsertNoLaboral`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  deleteNoLaboral(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}FlujoTrabajo/DeleteNoLaboral`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getUsuariosReenviar(IdActividad: number, IdRol: number, Idestado: number, IdestadoNuevo: number,IdSolicitud: number) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetUsuariosReenviar/${IdActividad}/${IdRol}/${Idestado}/${IdestadoNuevo}/${IdSolicitud}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  obtenerAcreditacionResumen(IdSolicitud: number) {
    return this.http
      .get<responseHttp>(`${this.apiUrlOEC}SolicitudAcreditacion/ObtenerAcreditacionResumen?IdSolicitud=${IdSolicitud}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  obtenerAutorizacionResumen(IdSolicitud: number) {
    return this.http
      .get<responseHttp>(`${this.apiUrlOEC}SolicitudAutorizacion/ObtenerAutorizacionResumen?IdSolicitud=${IdSolicitud}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }
}