import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/app/environment/environment ';

import { Store, Select } from '@ngxs/store';
import { LoginAction, LogoutAction } from "../../state/auth.actions";
import { responseFormLogin as AuthStateModel } from '../../core/models/auth.model';
import { responsePreRegister } from '../../core/models/auth.model';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public auth: Observable<AuthStateModel>;
  private apiUrl = environment.urlBase;
  router: any;
 // private isAuthenticated: boolean = false;


  constructor(
    private http: HttpClient,
    private store: Store
    ) {
      this.auth = this.store.select(state => state.auth.auth);
    }

   login(email: string, password: string) {
    return this.http.get<AuthStateModel>(`${this.apiUrl}Usuarios/Autentication/${email}/${password}/1`).pipe(
      map(result => {
        if (result.isSuccess) {
          this.store.dispatch(new LoginAction(result));
          return result;
        } else {
          return false;
        }

      })
    );
  }

  // Método para cerrar sesión y desautenticar al usuario
  logout(): void {
    let resetAuth = {
      firstName:  null,
      username:  null,
      lastname:  null,
      accessRol:  null,
      isSuccess: null,
      messages:  null,
    }
    this.store.dispatch(new LogoutAction(resetAuth));
  }

  register(){

  }

  preregister (email: string) {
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
