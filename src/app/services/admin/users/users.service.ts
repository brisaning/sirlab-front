import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import {
  responseHttp,
  responseRolesResult,
} from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  apiUrl = environment.urlBase;

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) {
    this.apiUrl = 'http://181.224.34.32:4003/seguridad/Api/';
  }

  GetAllUser() {
    return this.http
      .get<responseHttp>(`${this.apiUrl}Usuarios/GetAllUser`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  editUser(data: any) {
    //revisar back
    return this.http
      .post<any>(
        `${this.apiUrl}Usuarios/InsertRol`,
        JSON.stringify(data),
        this.httpOptions
      )
      .pipe(
        map((response) => {
          console.log('Respuesta de la API:', response);
          return response;
        }),
        catchError((error) => {
          console.error('Error en la solicitud:', error);
          return of(false);
        })
      );
  }

  ActivateUser(id: number) {

    let data = {
      usuario:id
    }
    //revisar back
    return this.http
      .post<any>(
        `${this.apiUrl}Usuarios/ActivateUser `,
        JSON.stringify(data),
        this.httpOptions
      )
      .pipe(
        map((response) => {
          console.log('Respuesta de la API:', response);
          return response;
        }),
        catchError((error) => {
          console.error('Error en la solicitud:', error);
          return of(false);
        })
      );
  }

  
}
