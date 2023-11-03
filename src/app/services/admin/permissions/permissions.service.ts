import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp, responseRolesResult } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment ';

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {


  private apiUrl = environment.urlBase;

  constructor(private http: HttpClient) { }


  getPermissions(){
    return this.http
      .get<responseHttp>(
        `${this.apiUrl}PermisosContoller/GetAllPermisos`
      )
      .pipe(
        map((dataResult) => {
            return dataResult;
        })
      );
  }

}

