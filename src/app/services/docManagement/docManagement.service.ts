import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp } from 'src/app/core/models/admin.model';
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
}