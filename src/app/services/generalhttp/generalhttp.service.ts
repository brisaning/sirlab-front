import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from 'src/app/environment/environment';
import { ReposeAllCities, ResponseTypeQuejas } from 'src/app/core/models/general.model';

@Injectable({
  providedIn: 'root'
})
export class GeneralhttpService {

  private apiUrl = environment.urlBase;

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

  getAllTipoQuejas(){
    return this.http.get<ResponseTypeQuejas>(`${this.apiUrl}Quejas/GetAllTipoQuejas/`).pipe(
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
