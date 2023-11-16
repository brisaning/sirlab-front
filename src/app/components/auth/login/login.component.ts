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
        .subscribe((data) => {
          this.isLoading = false;
          console.log(data);
          if (data) {
            this.route.navigate(['/', 'dashboard']);
          } else {
            alert('Error de usuario y/o contraseña');
          }
        });
    } else {
      this.showMsg('Debs enviar toda la info', 'error', 'error');
    }
  }
}
