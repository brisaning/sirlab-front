import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  credentials: UserCredentials = {
    username: '',
    password: '',
  };

  registerForm: FormGroup;
  toppings = new FormControl('');

  toppingList: string[] = ['Cedula de Ciudadanía', 'Cedula de Extrangería', 'Pasaporte', 'Nit'];

  constructor(
    private authSvc: AuthService,
     private route: Router,
     private fb: FormBuilder
     ) {

      this.registerForm = this.fb.group({
        name: ['', [Validators.required,  Validators.minLength(6)]],
        lastname: ['', [Validators.required,  Validators.minLength(6)]],
        numerodocumento: ['', [Validators.required, Validators.minLength(6)]],
        locateexpidition: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      });

     }



  ngOnInit() {}

  onSubmit() {
    if (this.registerForm.valid) {
      // Enviar los datos del formulario al servidor o realizar la autenticación aquí
      console.log('Formulario válido:', this.registerForm.value);
    }
  }
}
