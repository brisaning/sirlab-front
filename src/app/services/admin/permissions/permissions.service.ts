import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp, responseRolesResult } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment ';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {


  private apiUrl = environment.urlBase;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) { }


  getPermissions(){
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}PermisosContoller/GetAllPermisos`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

  GetPermissionsById(id_permiso:number, id_modulo: number){
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}Permisos/GetPermisoById/${id_modulo}?idPermiso=%${id_permiso}`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

  registerPermissions(data: any) {//revisar back
    return this.http.post<any>(`${this.apiUrl}Permisos/InsertPermiso`, JSON.stringify(data), this.httpOptions).pipe(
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

  editPermissions(data: any) {//revisar back
    return this.http.post<any>(`${this.apiUrl}Permisos/EditPermiso`, JSON.stringify(data), this.httpOptions).pipe(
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

