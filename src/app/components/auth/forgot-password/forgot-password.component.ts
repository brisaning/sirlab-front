import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';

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
  captchaResolved: boolean = false;
  recaptchaSiteKey: string = '6Le6IgkrAAAAACgQrusUfp-_wnqXY6TovMqw_9c_';

  constructor(
    private authSvc: AuthService,
    private route: Router,
    private fb: FormBuilder,
    private snackbarService: SnackbarService,
    private readonly parameterService: ParametrizacionService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      recaptcha: ['', Validators.required]
    });
  }

  ngOnInit() { 
    this.getCaptchaSiteKey();
  }

  getCaptchaSiteKey() {
    const paramCode = 'CAPTCHA_SITE_KEY';
    this.parameterService.getParameter(paramCode).subscribe((response: any) => {
      this.recaptchaSiteKey = response.valor;
    });
  }

  onCaptchaResolved(response: string) {
    this.captchaResolved = true;
    this.loginForm.patchValue({ recaptcha: response });
  }

  onSubmit() {
    if (this.loginForm.invalid) {
      this.snackbarService.open('Complete el formulario y la validación del reCAPTCHA', 'Error', 'error');
      return;
    }

    this.authSvc.remenber(this.loginForm.value.email).subscribe(
      (data: any) => {
        if (data['isSuccess']) {
          this.snackbarService.open(data.messages, 'Correcto', 'success');
          this.route.navigate(['/auth/login'])
        } else {
          this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
        }
      }
    );
  }
}
