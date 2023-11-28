import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import {
  responseHttp,
  responseRolesResult,
  responsegetAllUser,
} from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment';
import { responseRegister } from 'src/app/core/models/auth.model';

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

  AddRolUser(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Usuarios/Insertusuario`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        console.log('Respuesta de la API:', response);
        return response; // Devuelve la respuesta exitosa
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  GetallUsuarioRoles(idUser:number){
    return this.http
      .get<responseHttp>(`${this.apiUrl}/api/Rol/GetallUsuarioRoles/${idUser}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }


}
