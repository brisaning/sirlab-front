import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError, timer } from 'rxjs';
import { tap, switchMap, take } from 'rxjs/operators';

import { environment } from 'src/app/environment/environment';

import { Store, Select } from '@ngxs/store';
import { LoginAction, LogoutAction, UpdateActivateAction } from '../../state/auth/auth.actions';
import { reponseAuth as AuthStateModel, reponseAuth, requestChangePassword, responseRegister } from '../../core/models/auth.model';
import { responsePreRegister } from '../../core/models/auth.model';

import { ResponseTypeDocument } from 'src/app/core/models/general.model';
import { responseHttp } from 'src/app/core/models/admin.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  public auth: Observable<AuthStateModel>;
  apiUrl = environment.urlBase;
  router: any;
  // private isAuthenticated: boolean = false;

  private inactivityTimer$ = timer(1200000); 


  constructor(
    private http: HttpClient, 
    private store: Store,
    ) {
    this.auth = this.store.select((state) => state.auth.auth);

  }

  resetInactivityTimer() {
    this.inactivityTimer$ = this.inactivityTimer$.pipe(
      switchMap(() => timer(1200000))
    );
  }

  login(email: string, password: string): Observable<reponseAuth> {
    
    const data = { user:email, password:password };

    console.log("Autenticando");

    return this.http.post<reponseAuth>(`seguridad-api/Api/Usuarios/Autentication`, JSON.stringify(data), this.httpOptions).pipe(
      map((result) => {
        console.log(result);
        if (result.isSuccess || result.messages == 'El usuario no esta activo') {
          this.saveStorageUser(result); 
          this.resetInactivityTimer();
        }
        return result;
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        throw error; // Lanza el error en lugar de retornar 'false'
      })
    );
  }

  saveStorageUser(data:AuthStateModel){
    this.store.dispatch(new LoginAction(data)); 
  }

  observeInactivityTimer() {
    return this.inactivityTimer$.pipe(
      tap(() => {
      })
    );
  }


  // Método para cerrar sesión y desautenticar al usuario
  logout(): void {
    let resetAuth: AuthStateModel = {
        token: "",
        nombres: "",
        apellidos: "",
        messages: "",
        idUser: 0,
        isSuccess: false,
        validado: 0,
        activo: 0,
        desActivo: "",
        rols: "",
        numeroDocumento:0,
        correoElectronico:"",
        accesos: [],
        oec: {
          idOrganizacion: 0,
          razonSocial: "",
          direccionAtributo1: "",
          direccionAtributo2: "",
          direccionAtributo3: "",
          direccionAtributo4: "",
          direccionAtributo5: "",
          direccionAtributo6: "",
          direccionAtributo7: "",
          direccionAtributo8: "",
          direccionAtributo9: "",
          direccionGenerada: "",
          idCiudad: 0,
          idDepartamento: null,
          idTipoOrganizacion: null,
          acreditacionAutorizacion: 0,
          fechaCreacion: null,
          usuarioCreacion: "",
          fechaModificacion: null,
          usuarioModificacion: "",
          numeroDocumento: null
        }

    };
    this.store.dispatch(new LogoutAction(resetAuth));
  }

  getTypeDocument() {
    return this.http
      .get<ResponseTypeDocument>(`${this.apiUrl}Usuarios/GetAllTipoDocumento/`)
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getInfoPerfil(id:number) {
    return this.http
      .get<responseHttp>(`${this.apiUrl}Usuarios/GetUserById/${id}`)
      .pipe(
        map((result) => {
            return result.result;
          
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  register(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Usuarios/Insertusuario`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        console.log('Respuesta de la API:', response);
        return response; // Devuelve la respuesta exitosa
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  preregister(email: string) {
    return this.http
      .get<responsePreRegister>(
        `${this.apiUrl}Usuarios/ValidateOnlyUser/${email}`
      )
      .pipe(
        map((result) => {
          console.log(result);
          return result;
        })
      );
  }


  changePasswor_firstLogin(data:requestChangePassword) {

    let dataSend = {
      Password : data.password,
      NewPassword: data.newPassword,
      ReNewPassword: data.reNewPasword,
      idUser: data.idUsuario
    }

  return this.http.post<reponseAuth>(`${this.apiUrl}Usuarios/ChangePassword`, JSON.stringify(dataSend), this.httpOptions).pipe(
    map((result) => {
      console.log('Respuesta de la API:', result);
      if (result.isSuccess) {
       // this.store.dispatch(new LoginAction(result));
       this.store.dispatch(new UpdateActivateAction(1));
      }
      return result;
    }),
    catchError((error) => {
      console.error('Error en la solicitud:', error);
      // Puedes manejar el error aquí si es necesario
      return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
    })
  );

  }

  editUser(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Usuarios/Editusuario`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        console.log('Respuesta de la API:', response);
        return response; // Devuelve la respuesta exitosa
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  remenber(email: string) {
    return this.http
      .get<responsePreRegister>(
        `${this.apiUrl}Usuarios/remenber/${email}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result;
          } else {
            return false;
          }
        })
      );
  }

}
