import {
  Component,
  AfterViewInit,
  ViewChild,
  ChangeDetectorRef,
} from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements AfterViewInit {
  message!: string;
  action!: string;
  panelClass!: string;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  isLoading = false;

  loginForm: FormGroup;

  constructor(
    private authSvc: AuthService,
    private route: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
    this.message = '';
    this.action = '';
    this.panelClass = '';
  }

  ngAfterViewInit() {}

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
          next: (data) => {
            this.isLoading = false;
            console.log(data);
            if (data.messages=="Proceso realizado éxitosamente.") {
              this.route.navigate(['/', 'dashboardOEC']);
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
}
