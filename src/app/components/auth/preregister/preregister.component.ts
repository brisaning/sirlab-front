import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { responseUserResult } from 'src/app/core/models/admin.model';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';
@Component({
  selector: 'app-preregister',
  templateUrl: './preregister.component.html',
  styleUrls: ['./preregister.component.scss']
})
export class PreregisterComponent implements OnInit {

  preregisterForm: FormGroup;
  toppings = new FormControl('');

  toppingList: string[] = ['Cedula de Ciudadanía', 'Cedula de Extrangería', 'Pasaporte', 'Nit'];

  captchaResolved: boolean = false;
  recaptchaSiteKey: string = '6Ld1FAMrAAAAADvpc31XnCXw0_5u6vBEZ0Uw0l3b';

  constructor(
    private authSvc: AuthService,
    private route: Router,
    private fb: FormBuilder,
    private snackbarService: SnackbarService,
    private readonly parameterService: ParametrizacionService
  ) {
    this.preregisterForm = this.fb.group({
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
      debugger;
      this.recaptchaSiteKey = response.valor;
    });
  }

  onCaptchaResolved(response: string) {
    this.captchaResolved = true;
    this.preregisterForm.patchValue({ recaptcha: response });
  }

  onSubmit() {
    if (this.preregisterForm.invalid) {
      this.snackbarService.open('Complete el formulario y la validación del reCAPTCHA', 'Error', 'error');
      return;
    }

    this.authSvc.preregister(this.preregisterForm.value.email).subscribe((data: any) => {
      if (data.isSuccess) {
        this.snackbarService.open('Puede proceder a crear tu usuario', 'Info', 'info');
        this.route.navigate(['/auth/register'], { queryParams: { email: this.preregisterForm.value.email.toLowerCase() } });
      } else {
        this.snackbarService.open(data.messages, 'Error', 'error');
      }
    });
  }
}

