import {
  Component,
  ViewChild,
  ChangeDetectorRef,
  OnInit,
} from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { CookieService } from 'ngx-cookie-service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {

  isLoading = false;

  loginForm: FormGroup;

  viewPass = false;

  constructor(
    private authSvc: AuthService,
    private route: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private cookieService: CookieService,
    private snackbarService: SnackbarService,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
  }

  ngOnInit(): void {
    const storedToken = this.cookieService.get('S1r_');
    if (storedToken) {
    } else {
    }
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      // Enviar los datos del formulario al servidor o realizar la autenticación aquí
      this.authSvc
        .login(this.loginForm.value.email, this.loginForm.value.password)
        .subscribe({
          next: (data:any) => {
            this.isLoading = false;
            if (data.messages=="Proceso realizado exitosamente.") {
              
              if (this.loginForm.value.rememberMe) {
                
                const token = 'P4sw0rd*123';

                const now = new Date();
                now.setHours(now.getDay() + 7);
                const secureFlag = true;
                this.cookieService.set('S1r_', token, now, '/', '/', secureFlag);
                
              }

              let rols = data.result.rols;

              if (rols.length <= 0) {
                this.route.navigate(['/', 'cotizador']);
              } else {

                const adminObjects = rols.filter(
                  (rol: { descripcion: string | string[] }) =>
                    rol.descripcion.includes('Administrador')
                );

                const OECObjects = rols.filter(
                  (rol: { descripcion: string | string[] }) =>
                    rol.descripcion.includes('OEC')
                );  

                if (adminObjects.length > 0) {
                  this.route.navigate(['/', 'admin']);
                }
                if (OECObjects.length > 0) {
                  this.route.navigate(['/', 'dashboardOEC']);
                }
                if (adminObjects.length == 0 && OECObjects.length == 0) {
                  this.route.navigate(['/', 'dashboard']);
                }

              }


              this.snackbarService.open('Bienvenido a SIRLAB has iniciado correctamente. ', 'success', 'success');
            }
            else if (data.messages == "El usuario no esta activo") {
              this.snackbarService.open('Debes actualizar tu contraseña. ', 'info', 'info');
              this.route.navigate(['/updatePassword']);
            }
            else if(data.messages == "Usuario no existe") {
              this.snackbarService.open('El usuario no existe, por favor realizar el proceso de registro. ', 'error', 'error');
            }
            else if (data.messages == "Contraseña incorrecta") {
              this.snackbarService.open('Error de Usuario y/o contraseña. ', 'error', 'error');
            }
          },
          error: (error) => {
            this.isLoading = false;
            console.error('Error en la autenticación:', error);
            this.snackbarService.open('ha ocurrido un error inesperado, por favor intente nuevamente. ', 'error', 'error');
          },
        });
    } else {
      this.snackbarService.open('Ingrese usuario y contraseña', 'error', 'error');
    }
  }

  changeViewPassword() {
    this.viewPass = this.viewPass? false: true;
  }
}
