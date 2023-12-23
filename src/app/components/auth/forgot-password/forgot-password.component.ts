import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { requestLoginForm } from '../../../core/models/auth.model'; // Importa la interfaz del modelo
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  credentials: UserCredentials = {
    username: '',
    password: '',
  };

  loginForm: FormGroup;

  constructor(
    private authSvc: AuthService,
     private route: Router,
     private fb: FormBuilder,
     private snackbarService: SnackbarService,
     ) {

      this.loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      });

     }



  ngOnInit() {}

  onSubmit() {
    if (this.loginForm.valid) {
      this.authSvc.remenber(this.loginForm.value.email).subscribe(
        (data: any)=>{
          if (data['isSuccess']) {
          this.snackbarService.open(data.messages, 'Correcto', 'success');
            this.route.navigate(['/auth/login'])
          } else  {
            this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
          }
        }
        )
    }
  }

  resolved(captchaResponse: string) {
    console.log(`Resolved captcha with response: ${captchaResponse}`);
  }
}
