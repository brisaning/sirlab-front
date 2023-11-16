import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { ApiResponse } from 'src/app/models/parameters';
import { environment } from 'src/app/environment/environment ';
@Injectable({
  providedIn: 'root',
})
export class ParametersService {
  private apiUrl = environment.urlBaseAdmin;

  constructor(private http: HttpClient) {}

  getAllParametros(pageIndex: number, pageSize: number) {
    return this.http
      .get<ApiResponse>(
        `${this.apiUrl}Parametros/GetParametrosDetallado?Paginas=${pageIndex}&Registros=${pageSize}`
      )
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

  getAllArrays() {
    return this.http.get<any>(`${this.apiUrl}Matriz/GetAllMatriz`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllComponents(idParametroMatriz: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}MatrizComponente/GetComponentesPorMatriz?IdMatriz=${idParametroMatriz}`
      )
      .pipe(
        map((result) => {
          console.log(result);
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }
}
