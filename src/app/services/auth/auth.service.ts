import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserCredentials } from '../../core/models/auth.model'; // Importa la interfaz
import { UserResponse } from '../../core/models/responsehttp.model';
import { enviromenment } from 'src/app/environment/environment ';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = enviromenment.urlBase;
  private isAuthenticated: boolean = false;


  constructor(private http: HttpClient) {}

  // Tipa la función authenticate y la respuesta Observable
  authenticate(credentials: UserCredentials): Observable<UserResponse[]> {
    return this.http.get<UserResponse[]>(`${this.apiUrl}?username=${credentials.username}`);
  }

   // Método para simular el inicio de sesión y autenticar al usuario
   login(): void {
    // Lógica para autenticar al usuario, por ejemplo, verificar un token en el almacenamiento local
    // Si la autenticación es exitosa, establecer isAuthenticated en true
    this.isAuthenticated = true;
  }

  // Método para cerrar sesión y desautenticar al usuario
  logout(): void {
    // Lógica para cerrar sesión, por ejemplo, eliminar el token en el almacenamiento local
    // Si la sesión se cierra, establecer isAuthenticated en false
    this.isAuthenticated = false;
  }

  // Método para verificar si el usuario está autenticado
  isLoggedIn(): boolean {
    return this.isAuthenticated;
  }

}
