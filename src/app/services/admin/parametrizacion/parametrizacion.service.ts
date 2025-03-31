import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, switchMap } from 'rxjs';
import { environment } from 'src/app/environment/environment';
import { ParametroGeneralBackend, PeriodicidadContrasena, ResponseModel, SalarioMinimo, TerminosCondiciones } from './parametrizacion.model';

@Injectable({
  providedIn: 'root'
})
export class ParametrizacionService {
    
  apiUrl = environment.urlBaseAdmin;

  constructor(private http: HttpClient) {}

  getParameter(code: string): Observable<any> {
    return this.http.get<ResponseModel<ParametroGeneralBackend>>(`${this.apiUrl}ParametroGeneral/GetByParameter?parametro=${code}`).pipe(
      map(response => {
        if (!response.isSuccess || !response.result) {
          throw new Error("No se pudo obtener el parámentro de sistema.");
        }
        return response.result;
      })
    );
  }

  getTerminosCondiciones(): Observable<TerminosCondiciones> {
    return this.http.get<ResponseModel<ParametroGeneralBackend>>(`${this.apiUrl}ParametroGeneral/GetByParameter?parametro=URL_TERMINOS`).pipe(
      map(response => {
        if (!response.isSuccess || !response.result) {
          throw new Error("No se pudo obtener los datos de términos y condiciones.");
        }
        return {
          idParametro: response.result.idParametro,
          url: response.result.valor
        };
      })
    );
  }

  getSalariosMinimos(): Observable<SalarioMinimo[]> {
    return this.http.get<ResponseModel<ParametroGeneralBackend[]>>(`${this.apiUrl}ParametroGeneral/GetAll`).pipe(
      map(response => {
        if (!response.isSuccess || !response.result) {
          throw new Error("No se pudo obtener los datos de salario mínimo.");
        }
  
        let salarios = response.result
          .filter(item => item.clase === "SALARIO_MIN")
          .map(item => ({
            id: item.idParametro,
            anio: parseInt(item.periodo, 10),
            salarioMinimo: parseFloat(item.valor),
            vigente: item.vigente
          }));
  
        salarios = salarios.filter((item, index, self) =>
          index === self.findIndex(t => t.anio === item.anio)
        );
  
        return salarios;
      })
    );
  }
  
  getPeriodicidadContrasena(): Observable<PeriodicidadContrasena> {
    return this.http.get<ResponseModel<ParametroGeneralBackend>>(`${this.apiUrl}ParametroGeneral/GetByParameter?parametro=CAMBIO_CONTRASEÑA`).pipe(
      map(response => {
        if (!response.isSuccess || !response.result) {
          throw new Error("No se pudo obtener la periodicidad del cambio de contraseña.");
        }
        return {
          periodicidad: parseInt(response.result.valor, 10)
        };
      })
    );
  }

  saveTerminosCondiciones(data: TerminosCondiciones): Observable<ResponseModel<ParametroGeneralBackend>> {
    return this.getTerminosCondiciones().pipe(
      switchMap(terminosExistentes => {
        const body = {
          idParametro: terminosExistentes.idParametro || 0, 
          clase: "URL_TERMINOS",
          tipo: "STRING",
          periodo: "", 
          valor: data.url,
          vigente: true,
          activo: true
        };
        return this.http.post<ResponseModel<ParametroGeneralBackend>>(`${this.apiUrl}ParametroGeneral/Insert`, body);
      })
    );
  }

  saveSalarioMinimo(data: SalarioMinimo): Observable<ResponseModel<ParametroGeneralBackend>> {
    return this.getSalariosMinimos().pipe(
      switchMap(salariosExistentes => {
        const existingRecord = salariosExistentes.find(item => item.anio === data.anio);
        const isNew = !existingRecord;
  
        const body = {
          idParametro: isNew ? 0 : existingRecord!.id,  
          clase: "SALARIO_MIN",
          tipo: "DECIMAL",
          periodo: data.anio.toString(),
          valor: data.salarioMinimo.toFixed(0).toString(),
          vigente: true, 
          activo: true
        };
  
        return this.http.post<ResponseModel<ParametroGeneralBackend>>(`${this.apiUrl}ParametroGeneral/Insert`, body);
      })
    );
  }
}
