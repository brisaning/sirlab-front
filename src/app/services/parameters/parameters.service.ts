import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { ApiResponse } from 'src/app/models/parameters';
import { environment } from 'src/app/environment/environment';
import { responseRegister } from 'src/app/core/models/auth.model';
@Injectable({
  providedIn: 'root',
})
export class ParametersService {
  private apiUrl = environment.urlBaseAdmin;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) {}

  getAllParametros(pageIndex: number) {
    return this.http
      .get<ApiResponse>(
        `${this.apiUrl}Parametros/GetParametrosDetallado?Paginas=${pageIndex}&Registros=10`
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

  getAllVariable() {
    return this.http.get<any>(`${this.apiUrl}Variable/GetAllVariable`).pipe(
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

  getAllActividad() {
    return this.http.get<any>(`${this.apiUrl}Actividad/GetAllActividad`).pipe(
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

  getAllMetodo() {
    return this.http.get<any>(`${this.apiUrl}Metodo/GetAllMetodo`).pipe(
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

  getAllGrupo() {
    return this.http.get<any>(`${this.apiUrl}Grupo/GetAllGrupo`).pipe(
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

  insertMatriz(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}Matriz/InsertMatriz`, JSON.stringify(data), this.httpOptions).pipe(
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

  editMatriz(data:any){
    return this.http.post<responseRegister>(`${this.apiUrl}Matriz/EditMatriz`, JSON.stringify(data), this.httpOptions).pipe(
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
