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
import { Item, Cities } from 'src/app/core/models/general.model';
import { responseRegister } from 'src/app/core/models/auth.model';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';
import { ViewChild } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})     
export class RegisterComponent {
  registerForm: FormGroup;
  typeDocument = new FormControl('');
  locateexpidition = new FormControl('');

  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];

  emailInit = '';

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;
  message!: string;
  actionMessage!: string;
  panelClass!: string;
  action: string = '';
  termsUrl: string = ''; 

  constructor(
    private authSvc: AuthService,
    private gnralSrv: GeneralhttpService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private snackbarService: SnackbarService,
    private cdr: ChangeDetectorRef,
    private parametrizacionService: ParametrizacionService,
  ) {
    this.registerForm = this.fb.group({
      name:  ['', [Validators.required, Validators.minLength(4),  Validators.maxLength(50), this.noSpecialCharsValidator()]],
      lastname:  ['', [Validators.required, Validators.minLength(4),  Validators.maxLength(50), this.noSpecialCharsValidator()]],
      typeDocument: ['', Validators.required],
      numdDocumento: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(10),
          Validators.pattern(/^[0-9]+$/)
        ],
      ],
      locateexpidition: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      authorizemessages: [true, [Validators.requiredTrue]],
      termsandconditions: [true, [Validators.requiredTrue]],
      termsUrl: [true, [Validators.required, Validators.pattern('https?://.*')]],
    });
    this.getParamEmail();
    this.loadTerminosCondiciones();
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  getParamEmail(){
    this.ActiveRouter.queryParams.subscribe(params => {
      this.emailInit = params['email'];
      if (this.emailInit) {
        this.registerForm.patchValue({
          email: this.emailInit,
        });
      } else {
        this.route.navigate(['/auth/preregister']);
      }

    });

  }

  ngOnInit() {
    this.getTypeDocuments();
    this.getCities();
    this.loadTerminosCondiciones();
  }

  getTypeDocuments() {
    this.authSvc.getTypeDocument().subscribe((data) => {
      if (data !== undefined) {
        this.typeDocumentList = data;
      } else {
      }
    });
  }

  getCities() {
    this.gnralSrv.getTypeCities().subscribe((data) => {
      if (data !== undefined) {
        this.locateexpiditionList = data;
      } else {
      }
    });
  }

  onSubmit() {
    const now = new Date();
    const formattedDate = now.toISOString();

    if (!this.registerForm.value.termsandconditions) {
      this.showMsg('Debe aceptar los términos y condiciones para continuar', 'error', 'error');
      return;
    }

    const objRequestRegister = {
      idUsuario: 0,
      fechaRegistro: formattedDate,
      nombres: this.registerForm.value.name,
      apellidos: this.registerForm.value.lastname,
      idTipoDocumento: this.registerForm.value.typeDocument,
      numeroDocumento: this.registerForm.value.numdDocumento,
      correoElectronico: this.emailInit,
      idCiudad: this.registerForm.value.locateexpidition,
      estado: 0,
      descEstado: "string",
      autorizoCorreo: this.registerForm.value.authorizemessages ? 1 : 0,
      autorizoTratamiento: this.registerForm.value.termsandconditions ? 1 : 0,
      validado: 0,
      contraseña: "12345678",
      idOrganizacion: 0,
      messages: "mensajw",
      isSuccess: true
    }

    if (this.registerForm.valid) {
      this.authSvc.register(objRequestRegister).subscribe(
        (data: any)=>{
          if (data['isSuccess']) {
            alert('Usuario creado exitosamente');
            this.snackbarService.open('Usuario creado exitosamente', 'Correcto', 'success');
            this.route.navigate(['/auth/login'])
          }
        }
        )
    }
  }

  showMsg(message: string, action: string, panelClass: string) {
    this.message = message;
    this.action = action;
    this.panelClass = panelClass;
    this.cdr.detectChanges();
    this.snackbar.openSuccessSnackBar();
  }

  loadTerminosCondiciones() {
    this.parametrizacionService.getTerminosCondiciones().subscribe(response => {
      if (response?.url) {
        this.registerForm.get('termsUrl')?.setValue(response.url);
      }
    });
  }
}
