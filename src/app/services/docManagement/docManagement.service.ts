import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { responseHttp } from 'src/app/core/models/admin.model';
import { environment } from 'src/app/environment/environment';
@Injectable({
  providedIn: 'root',
})
export class DocManagementService {
  private apiUrl = environment.urlFlujoTrabajo;

  constructor(private http: HttpClient) { }

  getAllWorkFlowbyUser(idUser: any) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}FlujoTrabajo/GetallWorkFlowbyUser/${idUser}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }
}