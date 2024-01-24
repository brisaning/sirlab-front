import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseDate, responseHttp } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment';
@Injectable({
  providedIn: 'root',
})
export class DocManagementService {
  private apiUrl = environment.urlFlujoTrabajo;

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

  getUsuariosReenviar(IdActividad: number, IdRol: number, Idestado: number, IdestadoNuevo: number) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetUsuariosReenviar/${IdActividad}/${IdRol}/${Idestado}/${IdestadoNuevo}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }
}