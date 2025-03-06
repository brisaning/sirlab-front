import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, Subject, catchError, map, of, throwError, timer } from 'rxjs';
import { tap, switchMap, take, takeUntil } from 'rxjs/operators';

import { environment } from 'src/app/environment/environment';

import { Store, Select } from '@ngxs/store';
import { LoginAction, LogoutAction, UpdateActivateAction } from '../../state/auth/auth.actions';
import { reponseAuth as AuthStateModel, reponseAuth, requestChangePassword, responseRegister } from '../../core/models/auth.model';
import { responsePreRegister } from '../../core/models/auth.model';

import { ResponseTypeDocument } from 'src/app/core/models/general.model';
import { responseHttp } from 'src/app/core/models/admin.model';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from './confirmDialog.component';
import { NavigationEnd, Router } from '@angular/router';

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

  private inactivityTimer$ = new Subject<void>(); 
  private inactivityTimeout = 1200000; 
  private logoutTimeout = 300000; 
  private stopLogoutTimer$ = new Subject<void>();  
  private isDialogOpen = false; 

  constructor(
    private http: HttpClient, 
    private store: Store,
    private dialog: MatDialog,
    private router: Router
    ) {
      this.auth = this.store.select((state) => state.auth.auth);
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          if (event.url === '/auth/login') {
            this.stopInactivityTimer(); 
          } else {
            this.startInactivityTimer(); 
          }
        }
      });
      this.startInactivityTimer();
  }

  resetInactivityTimer() {
    if (this.router.url !== '/auth/login') { 
      this.inactivityTimer$.next(); 
    }
  }

  startInactivityTimer() {
    if (this.router.url === '/auth/login') return; 

    this.inactivityTimer$
      .pipe(switchMap(() => timer(this.inactivityTimeout)))
      .subscribe(() => {
        if (!this.isDialogOpen) { 
          this.promptSessionContinuation(); 
        }
      });
  }

  stopInactivityTimer() { 
    this.inactivityTimer$.next(); 
  }

  login(email: string, password: string): Observable<reponseAuth> {
    
    const data = { user:email, password:password };

    return this.http.post<reponseAuth>(`${this.apiUrl}Usuarios/Autentication`, JSON.stringify(data), this.httpOptions).pipe(
      map((result) => {
        if (result.isSuccess || result.messages == 'El usuario no esta activo') {
          this.saveStorageUser(result); 
          this.resetInactivityTimer();
        }
        return result;
      }),
      catchError((error) => {
        throw error;
      })
    );
  }

  saveStorageUser(data:AuthStateModel){
    this.store.dispatch(new LoginAction(data)); 
  }

  observeInactivityTimer() {
    return this.inactivityTimer$
  }  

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
    window.location.href = '/auth/login'; 
  }

  getTypeDocument() {
    return this.http
      .get<ResponseTypeDocument>(`${this.apiUrl}Usuarios/GetAllTipoDocumento/`)
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            return undefined; 
          }
        }),
        catchError((error) => {
          return of(undefined);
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
          return of(undefined); 
        })
      );
  }

  register(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Usuarios/Insertusuario`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        return of(false); 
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
      if (result.isSuccess) {
       this.store.dispatch(new UpdateActivateAction(1));
      }
      return result;
    }),
    catchError((error) => {
      return of(false);
    })
  );

  }

  editUser(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Usuarios/Editusuario`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        return response;
      }),
      catchError((error) => {
        return of(false);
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

  promptSessionContinuation(): void {
    if (this.isDialogOpen) return;  
    if (this.router.url === '/auth/login') return;

    this.isDialogOpen = true;  

    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Sesión Inactiva',
        message: '¿Deseas continuar con la sesión?',
        confirmText: 'Sí',
        cancelText: 'No'
      }
    });

    const autoLogoutTimer = timer(this.logoutTimeout)
      .pipe(takeUntil(this.stopLogoutTimer$))
      .subscribe(() => {
        dialogRef.close();
        this.logout();
      });

    dialogRef.afterClosed().subscribe((result) => {
      this.isDialogOpen = false;
      this.stopLogoutTimer$.next(); 

      if (result) {
        this.resetInactivityTimer();
      } else {
        this.logout(); 
      }
    });
  }
}
