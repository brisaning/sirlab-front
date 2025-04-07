import {
  Component,
  AfterViewInit,
  ViewChild,
  ChangeDetectorRef,
  OnInit,
} from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';

import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  message!: string;
  action!: string;
  panelClass!: string;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  isLoading = false;

  loginForm: FormGroup;

  viewPass = false;

  constructor(
    private authSvc: AuthService,
    private route: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private cookieService: CookieService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rememberMe: [false]
    });
    this.message = '';
    this.action = '';
    this.panelClass = '';
  }

  ngOnInit(): void {
    const storedToken = this.cookieService.get('S1r_');
    console.log('storedToken', storedToken);
    if (storedToken) {
      console.log('Token almacenado:', storedToken);
    } else {
      console.log('No se encontró la cookie');
    }
  }

  showMsg(message: string, action: string, panelClass: string) {
    this.message = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }

  onSubmit() {
    console.log(this.loginForm);
    if (this.loginForm.valid) {
      this.isLoading = true;
      // Enviar los datos del formulario al servidor o realizar la autenticación aquí
      console.log('Formulario válido:', this.loginForm.value);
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


              this.showMsg('Bienvenido a SIRLAB has iniciado correctamente. ', 'success', 'success');
            }
            else if (data.messages == "El usuario no esta activo") {
              this.showMsg('Debes actualizar tu contraseña. ', 'info', 'info');
              this.route.navigate(['/updatePassword']);
            }
            else if(data.messages == "Usuario no existe") {
              this.showMsg('El usuario no existe, por favor realizar el proceso de registro. ', 'error', 'error');
            }
            else if (data.messages == "Contraseña incorrecta") {
              this.showMsg('Error de Usuario y/o contraseña. ', 'error', 'error');
            }
          },
          error: (error) => {
            this.isLoading = false;
          console.error('Error en la autenticación:', error);
          // Puedes manejar el error de otra manera, por ejemplo, mostrar un mensaje al usuario.
          this.showMsg('ha ocurrido un error inesperado, por favor intente nuevamente. ', 'error', 'error');
          },
        });


    } else {
      this.showMsg('Debs enviar toda la info', 'error', 'error');
    }
  }

  changeViewPassword(){
    this.viewPass = this.viewPass? false: true;
  }
}
