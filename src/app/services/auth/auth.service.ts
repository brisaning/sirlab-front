import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UserCredentials } from '../../core/models/auth.model'; // Importa la interfaz
import { UserResponse } from '../../core/models/responsehttp.model';
import { environment } from 'src/app/environment/environment ';

import { Store, Select } from '@ngxs/store';
import { LoginAction, LogoutAction } from "../../state/auth.actions";
import { responseFormLogin as AuthStateModel } from '../../core/models/auth.model';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  public auth: Observable<AuthStateModel>;
  private apiUrl = environment.urlBase;
 // private isAuthenticated: boolean = false;


  constructor(
    private http: HttpClient,
    private store: Store
    ) {
      this.auth = this.store.select(state => state.auth.auth);
    }


  authenticate(credentials: UserCredentials): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}?username=${credentials.username}`);
  }


   login(email: string, password: string) {
    return this.http.get<any[]>('assets/mock-data.json').pipe(
      map(users => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          this.store.dispatch(new LoginAction(user));
          return user;
        } else {
          return false;
        }

      })
    );
  }

  // Método para cerrar sesión y desautenticar al usuario
  logout(): void {

  }

}
