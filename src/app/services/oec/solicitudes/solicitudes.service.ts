import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from 'src/app/environment/environment';

import { ApiResponse } from 'src/app/models/parameters';
import { responseRegister } from 'src/app/core/models/auth.model';
import {
  evaluacionConformidadRequest,
  dataSede,
  identificacionOrganismo,
  representanteLegal
} from 'src/app/core/models/solicitudes';

@Injectable({
  providedIn: 'root'
})
export class SolicitudesService {

  private apiUrl = environment.urlBaseAdmin;

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };


  constructor(private http: HttpClient) {

  }

  getAllParametros() {
    return this.http
      .get<ApiResponse>(`${this.apiUrl}Parametros/GetParametrosDetallado`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

   InsertSolicitud(data:evaluacionConformidadRequest){
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  editSolicitud(data:evaluacionConformidadRequest){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/editSolicitud/`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  InsertSedesSolicitud(data:dataSede){
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  EditSedesSolicitud(data:dataSede){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  InsertIdentificacionOrganismoSolicitud(data:identificacionOrganismo){
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertIdentificacionOrganismoSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  EditIdentificacionOrganismoSolicitud(data:identificacionOrganismo){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditIdentificacionOrganismoSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  InsertRepresentanteLegalSolicitud(data:representanteLegal){
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  EditRepresentanteLegalSolicitud(data:representanteLegal){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  InsertconflictosInteresSolicitud(data:representanteLegal){
    return this.http.post<responseRegister>(`${this.apiUrl}Solicitud/InsertSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

  EditconflictosInteresSolicitud(data:representanteLegal){
    return this.http.put<responseRegister>(`${this.apiUrl}Solicitud/EditSedesSolicitud`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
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

}
