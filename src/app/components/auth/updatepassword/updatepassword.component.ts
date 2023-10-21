import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';

import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-updatepassword',
  templateUrl: './updatepassword.component.html',
  styleUrls: ['./updatepassword.component.scss']
})
export class UpdatepasswordComponent {
  updatePasswordForm: FormGroup;
  typeDocument = new FormControl('');
  locateexpidition = new FormControl('');



  emailInit = '';

  constructor(
    private authSvc: AuthService,
    private gnralSrv: GeneralhttpService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute
  ) {
    this.updatePasswordForm = this.fb.group({
      NowPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10), Validators.pattern(/^[A-Za-z0-9%-.@]*$/)]],
      NewPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10), Validators.pattern(/^[A-Za-z0-9%-.@]*$/)]],
      RepetNewPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(10), Validators.pattern(/^[A-Za-z0-9%-.@]*$/)]]
    });
  }



  ngOnInit() {

  }


  onSubmit() {
    const now = new Date();
    const formattedDate = now.toISOString();

    console.log('Formulario válido:', formattedDate, this.updatePasswordForm.value);

    const objRequestRegister = {
      idUsuario: 0,
      fechaRegistro: formattedDate,
      nombres: this.updatePasswordForm.value.name,
      apellidos: this.updatePasswordForm.value.lastname,
      idTipoDocumento: this.updatePasswordForm.value.typeDocument,
      numeroDocumento: this.updatePasswordForm.value.numdDocumento,
      correoElectronico: this.emailInit,
      idCiudad: this.updatePasswordForm.value.locateexpidition,
      estado: 0,
      descEstado: "string",
      autorizoCorreo: 0,
      autorizoTratamiento: 0,
      validado: 0,
      contraseña: "12345678",
      idOrganizacion: 0,
      messages: "mensajw",
      isSuccess: true
    }



    if (this.updatePasswordForm.valid) {
      this.authSvc.register(objRequestRegister).subscribe(
        (data: any)=>{
          if (data['isSuccess']) {
            alert('Usuario creado exitosamente');
            this.route.navigate(['/auth/login'])
          }
        }
        )
    }
  }
}
