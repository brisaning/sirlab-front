import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { environment } from 'src/app/environment/environment';

import { ApiResponse } from 'src/app/models/parameters';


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

  getAllMatriz() {
    return this.http.get<ApiResponse>(`${this.apiUrl}Matriz/GetAllMatriz`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

}
