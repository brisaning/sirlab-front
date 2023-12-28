import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from 'src/app/environment/environment';
import { ReposeAllCities, ResponseTypeQuejas } from 'src/app/core/models/general.model';
import { responseHttp } from 'src/app/core/models/admin.model';
import { tipoOrganiList } from 'src/app/core/models/solicitudes';

@Injectable({
  providedIn: 'root'
})
export class GeneralhttpService {

  private apiUrl = environment.urlBase;
  private ApiSolicitud = environment.urlBaseSolicitud
  private apiSolicitudes = environment.urlBaseSolicitud;

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(
    private http: HttpClient,
  ) { }


  getTypeCities() {
    return this.http.get<ReposeAllCities>(`${this.apiUrl}Usuarios/GetAllCiudad/`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllDepartamento() {
    return this.http.get<ReposeAllCities>(`${this.ApiSolicitud}Departamento/GetAllDepartamentoes`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  GetAllParametrosDireccion() {
    return this.http.get<tipoOrganiList>(`${this.ApiSolicitud}TipoOrganizacion/GetAllTipoOrganizaciones`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  GetAllTipoOrganizaciones() {
    return this.http.get<tipoOrganiList>(`${this.ApiSolicitud}TipoOrganizacion/GetAllTipoOrganizaciones`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getCiudadByDeptoId(id:number) {
    return this.http.get<ReposeAllCities>(`${this.ApiSolicitud}Ciudad/GetCiudadByDepto?IdDepartamento=${id}`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllTipoQuejas(){
    return this.http.get<ResponseTypeQuejas>(`${this.apiSolicitudes}Quejas/GetAllTipoQuejas/`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }


  getTypeOECByIdUser(){
    return this.http.get<ResponseTypeQuejas>(`${this.apiSolicitudes}Quejas/GetAllTipoQuejas/`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  InsertQuejas(data: any) {
    return this.http.post<ResponseTypeQuejas>(`${this.apiSolicitudes}Quejas/InsertarQueja`, JSON.stringify(data), this.httpOptions).pipe(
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

  getAllTipoSolicitudes(){
    return this.http.get<responseHttp>(`${this.apiSolicitudes}TipoSolicitud/GetAllTipoSolicitudes/`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError(error => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

}
