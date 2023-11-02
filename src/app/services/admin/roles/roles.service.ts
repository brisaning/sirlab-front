import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseRoles, responseRolesResult } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment ';

@Injectable({
  providedIn: 'root'
})
export class RolesService {


  private apiUrl = environment.urlBase;

  constructor(private http: HttpClient) { }


  getRoles(){
    return this.http
      .get<responseRoles>(
        `${this.apiUrl}Rol/GetAllRoles`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

}
