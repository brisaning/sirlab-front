import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/app/environment/environment ';
import { responsePreRegister } from 'src/app/core/models/auth.model';

@Injectable({
  providedIn: 'root'
})
export class GeneralhttpService {

  private apiUrl = environment.urlBase;

  constructor(
    private http: HttpClient,
  ) { }


  getTypeDocument () {
    return this.http.get<responsePreRegister>(`${this.apiUrl}Usuarios/ValidateOnlyUser/${email}`).pipe(
      map(result => {
        if (result.isSuccess) {
          return result.result.estado;
        } else {
          return false;
        }

      })
    );
  }

}
