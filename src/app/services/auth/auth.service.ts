import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { UserCredentials } from '../../core/models/auth.model'; // Importa la interfaz
import { UserResponse } from '../../core/models/responsehttp.model';
import { enviromenment } from 'src/app/environment/environment ';
import { Store } from '@ngrx/store';
import * as AuthActions  from "../../core/states/auth/auth.actions";
import * as AuthSelectors   from "../../core/states/auth/auth.selectors";

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = enviromenment.urlBase;
 // private isAuthenticated: boolean = false;


  constructor(
    private http: HttpClient,
    private store: Store
    ) {}


  authenticate(credentials: UserCredentials): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}?username=${credentials.username}`);
  }


   login(email: string, password: string) {
    return this.http.get<any[]>('assets/mock-data.json').pipe(
      map(users => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
          this.store.dispatch(AuthActions.loginSuccess({ user }));
          return user;
        } else {
          return false;
        }

      })
    );
  }

  // Método para cerrar sesión y desautenticar al usuario
  logout(): void {
    this.store.dispatch(AuthActions.logout());
  }

}
