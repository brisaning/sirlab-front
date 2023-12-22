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
        email: ['', [Validators.required, Validators.email]],
      });

     }



  ngOnInit() {}

  onSubmit() {
    if (this.loginForm.valid) {
      this.authSvc.remenber(this.loginForm.value.email).subscribe(
        (data: any)=>{
          if (data['isSuccess']) {
            alert(data.messages);
            this.route.navigate(['/auth/login'])
          } else  {
            alert('Ha ocurrido un error, intente ás tarde');
          }
        }
        )
    }
  }

  resolved(captchaResponse: string) {
    console.log(`Resolved captcha with response: ${captchaResponse}`);
  }
}
