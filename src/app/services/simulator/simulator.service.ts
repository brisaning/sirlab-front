import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp } from 'src/app/core/models/admin.model';
import { ApiResponseAutorizacion } from 'src/app/models/parameters';
import { environment } from 'src/app/environment/environment';
@Injectable({
  providedIn: 'root',
})
export class SimulatorService {
  private apiUrl = environment.urlBaseSolicitud;

  constructor(private http: HttpClient) { }

  getXdays(days: any, location: string) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}Simulador/porDias/${days}/${location}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAllTipoOrganizaciones() {
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}TipoOrganizacion/getAllTipoOrganizaciones`
      )
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAllParametrosAutor(IdTipoOrganizacion: any) {
    return this.http
      .get<ApiResponseAutorizacion>(`${this.apiUrl}Simulador/GetAllParametrosAutor/${IdTipoOrganizacion}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getCiudadesRadio() {
    return this.http
      .get<responseHttp>(`${this.apiUrl}Ciudad/GetCiudadesRadio`)
      .pipe(
        map((dataResult) => {
          return dataResult.result.map((item) => ({
            ciudad: item.nombreCiudad,  
            departamento: item.nombreDepartamento, 
          }));
        })
      );
  }

  setSimuladorPorMatrizAcreditacion(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}Simulador/porMatrizAcreditacion`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  setSimuladorPorMatrizAutoriacion(data: any) {
    return this.http
      .post<responseHttp>(`${this.apiUrl}Simulador/porMatrizAutoriacion`, data)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }
}