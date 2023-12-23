import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { responseUserResult } from 'src/app/core/models/admin.model';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
@Component({
  selector: 'app-preregister',
  templateUrl: './preregister.component.html',
  styleUrls: ['./preregister.component.scss']
})
export class PreregisterComponent {


  preregisterForm: FormGroup;
  toppings = new FormControl('');

  toppingList: string[] = ['Cedula de Ciudadanía', 'Cedula de Extrangería', 'Pasaporte', 'Nit'];

  constructor(
    private authSvc: AuthService,
     private route: Router,
     private fb: FormBuilder,
     private snackbarService: SnackbarService
     ) {

      this.preregisterForm = this.fb.group({
        email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]]
      });

     }

  ngOnInit() {}

  onSubmit() {
    if (this.preregisterForm.valid) {
      // Enviar los datos del formulario al servidor o realizar la autenticación aquí
      // console.log('Formulario válido:', this.preregisterForm.value);
      this.authSvc.preregister(this.preregisterForm.value.email).subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Puede proceder a crear tu usuario', 'Info', 'info');
          this.route.navigate(['/auth/register'], { queryParams: { email: this.preregisterForm.value.email.toLowerCase() } });
        } else {
          this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
        }
      });

    }
  }
}

