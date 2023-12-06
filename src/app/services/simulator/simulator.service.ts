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
/** /api/Simulador/GetAllParametrosAutor/{IdTipoOrganizacion} */
/** post /api/Simulador/porMatrizAutoriacion */
/** [15:52] Victor Alexander Andrade Parra
{

  "idtipoOrganizacion": 0,

  "tipoLugar": "string",

  "equipos": [

    {

      "idParametrosAutorizacion": 0,

      "idMatriz": 0,

      "matriz": "string",

      "idComponente": 0,

      "componente": "string",

      "idTipoFuente": 0,

      "tipoFuente": "string",

      "idClaseEquipo": 0,

      "claseEquipo": "string",

      "idMetodo": 0,

      "metodo": "string",

      "cantidad": 0

    }

  ],

  "actividades": [

    {

      "idParametrosAutorizacion": 0,

      "idMatriz": 0,

      "matriz": "string",

      "idComponente": 0,

      "componente": "string",

      "idActividad": 0,

      "actividad": "string",

      "idTipoOrganización": 0

    }

  ]

} */