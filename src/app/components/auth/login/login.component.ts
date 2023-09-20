import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model'; // Importa la interfaz
import { UserResponse } from 'src/app/core/models/responsehttp.model';

import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { LoginForm } from '../../../core/models/auth.model'; // Importa la interfaz del modelo


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  credentials: UserCredentials = {
    username: '',
    password: '',
  };

  loginForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  login(): void {
    this.authService.authenticate(this.credentials).subscribe(
      (userData: UserResponse[]) => {
        // Acceder a las propiedades de UserData
        console.log(userData[0].id);
        console.log(userData[0].username);
      },
      (error) => {
        // Manejar errores de autenticación
        console.error(error);
      }
    );
  }


  onSubmit(): void {
    if (this.loginForm.valid) {
      const formData: LoginForm = this.loginForm.value;
      // Llama al servicio de autenticación para iniciar sesión
      this.authService.authenticate(formData).subscribe(
        (response) => {
          // Maneja la respuesta de la autenticación aquí
        },
        (error) => {
          // Maneja los errores de la autenticación aquí
        }
      );
    }
  }
  

}
