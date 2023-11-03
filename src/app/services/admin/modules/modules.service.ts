import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp, responseRolesResult } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment ';

@Injectable({
  providedIn: 'root'
})
export class ModulesService {

  private apiUrl = environment.urlBase;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) { }


  GetAllModulos(){
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}PermisosContoller/GetAllModulos`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

  GetModuleById(id:number){
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}Permisos/GetModuloById/${id}`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

  registerModule(data: any) {//revisar back
    return this.http.post<any>(`${this.apiUrl}Permisos/InsertModulo`, JSON.stringify(data), this.httpOptions).pipe(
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

  editModule(data: any) {//revisar back
    return this.http.post<any>(`${this.apiUrl}Permisos/EditModulo`, JSON.stringify(data), this.httpOptions).pipe(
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
