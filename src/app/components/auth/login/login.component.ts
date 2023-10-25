import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { requestLoginForm } from '../../../core/models/auth.model'; // Importa la interfaz del modelo

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  credentials: UserCredentials = {
    username: '',
    password: '',
  };

  isLoading=false;

  loginForm: FormGroup;

  constructor(
    private authSvc: AuthService,
     private route: Router,
     private fb: FormBuilder
     ) {

      this.loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      });

     }



  ngOnInit() {}

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      // Enviar los datos del formulario al servidor o realizar la autenticación aquí
      console.log('Formulario válido:', this.loginForm.value);
      this.authSvc.login(this.loginForm.value.email, this.loginForm.value.password).subscribe(
        data=>{
          this.isLoading=false;
          console.log(data);
          if (data) {
            this.route.navigate(['/', 'dashboard']);
          } else {
            alert('Error de usuario y/o contraseña')
          }
        }
      )
    }
  }
}
