import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, Subject, catchError, map, of } from 'rxjs';
import { environment } from 'src/app/environment/environment';

import { responseRegister } from 'src/app/core/models/auth.model';
import {
  ApiResponse,
  evaluacionConformidadRequest,
  dataSede,
  identificacionOrganismo,
  representanteLegal,
  ActiveMatrizllena,
  talentoHumano,
  conflictosInteres
} from 'src/app/core/models/solicitudes';
import { Organizacion, SedesOrganizacion, SoporteOrganizacion } from 'src/app/models/organizacion.interface';
import { Solicitud } from 'src/app/models/solicitud.interface';
import { Representante } from 'src/app/models/representante.interface';
import { FirmaSolicitud } from 'src/app/models/firma.interface';

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {

  private apiUrl = environment.urlBaseSolicitud;

  private idSolicitud = 0;
  private stepFinish = new BehaviorSubject<number>(1)
  private tipoSolicitud =1; // 1 acreditación 2 autorización
  private currentStep = new BehaviorSubject<number>(1)
  private formValidSubject = new Subject<boolean>();
  private btnFInalPaso1ValidSubject = new Subject<boolean>();
  private tipoOrganismo = 0;

  constructor(private http: HttpClient) { }

  getIdSolicitud() {
    return this.idSolicitud;
  }

  setIdSolicitud(id: number) {
    this.idSolicitud = id;
  }

  setStepFinish(step: number) {
    this.stepFinish.next(step);
  }

  getStepFinish() {
    return this.stepFinish.asObservable();
  }

  getTipoSolicitud() {
    return this.tipoSolicitud
  }

  setTipoSolicitud(tipo: number) {
    this.tipoSolicitud = tipo;
  }

  getTipotipoOrganismo() {
    return this.tipoOrganismo
  }

  setTipotipoOrganismo(tipo: number) {
    this.tipoOrganismo = tipo;
  }

  getCurrentStep() {
    return this.currentStep.asObservable();
  }

  setCurrentStep(step: number) {
    this.currentStep.next(step);
  }

  setFormValidity(valid: boolean) {
    this.formValidSubject.next(valid);
  }

  getFormValidity(): Observable<boolean> {
    return this.formValidSubject.asObservable();
  }

  setbtnFInalPaso1(valid: boolean) {
    this.btnFInalPaso1ValidSubject.next(valid);
  }

  getbtnFInalPaso1(): Observable<boolean> {
    return this.btnFInalPaso1ValidSubject.asObservable();
  }

  InsertSolicitud(data: evaluacionConformidadRequest) {
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  editSolicitud(data: evaluacionConformidadRequest) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/editSolicitud/`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  DeleteSolicitud(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAutorizacion/EliminarSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getSolicitudById(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ExisteAcreditacion?IdSolicitudAcreditacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getSolicitudById_Auto(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAutorizacion/ExisteAutorizacion?IdSolicitudAcreditacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  ObtenerOrganizacion(idUsuario: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Organizacion/GetOrganizacion?idUsuario=${idUsuario}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  ObtenerRepresentanteOrganizacion(idOrganizacion: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Representante/ObtenerRepresentanteOrganizacion?IdOrganizacion=${idOrganizacion}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  insertUpdateOrganizacion(organizacion: Organizacion) {
    return this.http.post<ApiResponse>(`${this.apiUrl}Organizacion/PostOrganizacion`, JSON.stringify(organizacion)).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  insertUpdateSedes(sedes: SedesOrganizacion) {
    return this.http.post<ApiResponse>(`${this.apiUrl}Organizacion/PostOrganizacionSedes`, JSON.stringify(sedes)).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  insertUpdateSoporte(soporte: SoporteOrganizacion) {
    return this.http.post<ApiResponse>(`${this.apiUrl}Organizacion/PostOrganizacionAdjuntos`, JSON.stringify(soporte)).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  InsertUpdateSolicitud(data: Solicitud) {
    return this.http.post<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/InsertSolicitud`, JSON.stringify(data)).pipe(
      map(response => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  insertUpdateRepresentante(representante: Representante) {
    return this.http.post<ApiResponse>(`${this.apiUrl}Representante/InsertRepresentante`, JSON.stringify(representante)).pipe(
      map(response => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  ObtenerOrganizacionPaso1(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Organizacion/ObtenerOrganizacionPaso1?IdOrganizacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  ObtenerOrganizacionPaso2(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Organizacion/ObtenerOrganizacionPaso2?IdOrganizacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getSolicitudAcreditacionById(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ExisteAcreditacion?IdSolicitudAcreditacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getSolicitudAutorizacionById(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAutorizacion/ExisteAutorizacion?IdSolicitudAcreditacion=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getDescargaArchivo(firma: FirmaSolicitud, tipoSolicitud: number) {
    const endpoint = tipoSolicitud === 2 ? 'SolicitudAutorizacion' : 'SolicitudAcreditacion';

    return this.http.post<ApiResponse>(`${this.apiUrl}${endpoint}/DescargaArchivo`, JSON.stringify(firma)).pipe(
      map(response => response),
      catchError((error) => {
        console.error('Error interno generando el documento:', error);
        return of(false);
      })
    );
  }


  getSolicitud(id:string = '0') {
    return this.http.get<ApiResponse>(`${this.apiUrl}/SolicitudAcreditacion`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  InsertSedesSolicitud(data: dataSede) {
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSedesSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditSedesSolicitud(data: dataSede) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getSedesSolicitud(id: string) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/getSedesSolicitud?id=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getAllTipoSolicitudes() {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/GetAllTipoSolicitudes`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  InsertIdentificacionOrganismoSolicitud(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAutorizacion/InsertSolicitudAutorizacionPaso`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response) {
          return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditIdentificacionOrganismoSolicitud(data: identificacionOrganismo) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditIdentificacionOrganismoSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getIdentificacionOrganismoSolicitud(paso:number, id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAutorizacion/ObtenerSolicitudPaso${paso}?IdSolicitud=${id}&IdtipoSolicitud=${tipo}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getRepresentante( id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ObtenerRepresentante?IdSolicitud=${id}&IdTipoSolicitud=${tipo}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getDocRepresentante( id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ObtenerDocumentosRepresentante?IdSolicitud=${id}&IdTipoSolicitud=${tipo}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getActividadEquipos(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAutorizacion/ObtenerActividadEquipos?IdSolicitud=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  private apiUrlAdmin = environment.urlBaseAdmin;

  GetMatrizLaboratorio( id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrlAdmin}Parametros/GetMatrizLaboratorioSolicitud?IdSolicitud=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getConflictoInteres(paso:number, id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ObtenerConflictoInteres?IdSolicitudAcreditacion=${id}&IdTipoSolicitud=${tipo}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  ObtenerPersonal( id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ObtenerPersonal?IdSolicitud=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getAllSolicitudesAcreditacion() {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/GetAllSolicitudAcreditaciones`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getAllSolicitudes(id:string) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/GetAllSolicitudes?IdUsuario=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getEnvioSolicitud( id: number, tipo:number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}SolicitudAcreditacion/ObtenerEnvioSolicitud?IdSolicitud=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  InsertRepresentanteLegalSolicitud(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAutorizacion/InsertSolicitudRepresentante`, JSON.stringify(data)).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  EditRepresentanteLegalSolicitud(data: representanteLegal) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getRepresentanteLegalSolicitud(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/getRepresentanteLegalSolicitud?id=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  InsertconflictosInteresSolicitud(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAcreditacion/InsertConflictoInteres`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditconflictosInteresSolicitud(data: conflictosInteres) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getconflictosInteresSolicitud(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/getconflictosInteresSolicitud?id=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  InsertconMatrizSolicitud(data: ActiveMatrizllena) {
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertconMatrizSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditMatrizSolicitud(data: ActiveMatrizllena) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditMatrizSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertTalentoHumanoSolicitud(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAcreditacion/InsertPersonal`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertActividadPersonalSolicitud(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAutorizacion/InsertActividadPersonal`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertRegistroActividadEquipos(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAutorizacion/InsertRegistroActividadEquipos`, JSON.stringify(data)).pipe(
      map((response) => {
          return response; // Devuelve la respuesta exitosa
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getTalentoHumanoSolicitud(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/getTalentoHumanoSolicitud?id=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  EditTalentoHumanoSolicitud(data: talentoHumano) {
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/InsertTalentoHumanoSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertFirmaYenvioSolicitud(data: any, tipoSolicitud: number) {
    const endpointBase = tipoSolicitud === 2 ? 'SolicitudAutorizacion' : 'SolicitudAcreditacion';
    const metodo = tipoSolicitud === 2 ? 'EnvioSolicitudAutorizacion' : 'EnvioSolicitudAcreditacion';

    return this.http.post<responseRegister>(`${this.apiUrl}${endpointBase}/${metodo}`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response;
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        return of(false);
      })
    );
  }

  EditFirmaYenvioSolicitud(data:any){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/InsertFirmaYenvioSolicitud`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getFirmaYenvioSolicitud(id: number) {
    return this.http.get<ApiResponse>(`${this.apiUrl}Solicitud/getFirmaYenvioSolicitud?id=${id}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }


  InsertMatriz(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}SolicitudAcreditacion/InsertMatriz`, JSON.stringify(data)).pipe(
      map((response) => {
        if (response.isSuccess) {
        return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  getAlcanceAutorizacion(idSolicitud: number) {
    return this.http
      .get<any>(`${this.apiUrl}SolicitudAutorizacion/GetAlcanceSolAut?IdSolicitud=${idSolicitud}`)
      .pipe(
        map((res) => res.result),
        catchError((error) => {
          console.error(error);
          return of(undefined);
        })
      );
  }
}
