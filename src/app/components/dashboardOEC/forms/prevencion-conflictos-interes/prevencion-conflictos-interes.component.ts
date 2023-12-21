import { Component, Input, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';

@Component({
  selector: 'app-prevencion-conflictos-interes',
  templateUrl: './prevencion-conflictos-interes.component.html',
  styleUrls: ['./prevencion-conflictos-interes.component.scss'],
})
export class PrevencionConflictosInteresComponent implements OnInit {
  @Input()
  idSolicitud!: string;

  @Input()
  tipoSolicitud!: number;

  conflictosForm: FormGroup;
  formulariosDinamicos: FormGroup[] = [];
  formulariosDinamicos2: FormGroup[] = [];

  servcioConsultoriaSelect = {
    name: '',
    id: 0,
  };

  auditoriaInternaSelect = {
    name: '',
    id: 0,
  };

  selectOption = [
    {
      id: 1,
      name: 'Si',
    },
    {
      id: 2,
      name: 'No',
    },
  ];

  tipoRepresentante = [
    {
      id: 1,
      name: 'Natural',
    },
    {
      id: 2,
      name: 'Jurídica',
    }
  ];

  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  idOrganizacion= 0;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
  ) {
    this.conflictosForm = this.fb.group({
      idSolicitud: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      typeDocument: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.agregarNuevoFormulario();
    this.agregarNuevoFormulario2();
    this.conflictosForm.valueChanges.subscribe(() => {
      // Cuando cambian los valores del formulario, valida y comunica la validez
      const isValid = this.conflictosForm.valid;
      this.solicitudesSrv.setFormValidity(isValid);
    });
    this.solicitudesSrv.setFormValidity(false);
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.getUserData();

    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
  }

  getUserData() {
    this.idOrganizacion = this.isAuthenticated.result?.oec?.idOrganizacion
    let rols = this.isAuthenticated.result?.rols;
    if (rols) {
      const adminObjects = rols.filter(
        (rol: { descripcion: string | string[] }) =>
          rol.descripcion.includes('Administrador')
      );

      if (adminObjects.length > 0) {
        this.rolUser = 'Administrador';
      }
    }
    this.nameUser =
      this.isAuthenticated?.result?.nombres +
      ' ' +
      this.isAuthenticated?.result?.apellidos;
  }

  onChangePregunta() {
    // Lógica para manejar el cambio de la opción seleccionada
    console.log('Opción seleccionada:', this.servcioConsultoriaSelect);
    // Puedes llamar a la función 'change(pregunta)' aquí si es necesario.
    // change(this.servcioConsultoriaSelect);
  }

  changeForm() {
    console.log(this.formulariosDinamicos);
  }

  agregarNuevoFormulario() {
    if (this.formulariosDinamicos.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        nombre: ['', Validators.required],
        tipoRepresentante: ['', Validators.required],
        nombreAsesor: ['', Validators.required],
        fechaRadicado: ['', Validators.required],
      });

      this.formulariosDinamicos.push(nuevoFormulario);
    } else {
      this.snackbarService.open('Solo se permite agregar máximo 4 formularios', 'Error', 'error');
    }
  }

  agregarNuevoFormulario2() {
    if (this.formulariosDinamicos2.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        nombre2: ['', Validators.required],
        tipoRepresentante2: ['', Validators.required],
        nombreAsesor2: ['', Validators.required],
        fechaRadicado2: ['', Validators.required],
      });

      this.formulariosDinamicos2.push(nuevoFormulario);
    } else {
      this.snackbarService.open('Solo se permite agregar máximo 4 formularios', 'Error', 'error');
    }
  }

  eliminarFormulario(index: number) {
    if (this.formulariosDinamicos.length > 1) {
      this.formulariosDinamicos.splice(index, 1);
    }
  }

  eliminarFormulario2(index: number) {
    if (this.formulariosDinamicos2.length > 1) {
      this.formulariosDinamicos2.splice(index, 1);
    }
  }


  enviarPeticion() {
    if ( this.servcioConsultoriaSelect.name == 'No' && this.auditoriaInternaSelect.name == 'No') {
      this.registerData();
    } else if (
      this.servcioConsultoriaSelect.name == 'No' &&  this.formulariosDinamicos2[0].valid &&  this.auditoriaInternaSelect.name == 'Si') {
        this.registerData();
    } else if (  this.servcioConsultoriaSelect.name == 'Si' && this.formulariosDinamicos[0].valid && this.auditoriaInternaSelect.name == 'No') {
      this.registerData();
    } else if (  this.servcioConsultoriaSelect.name == 'Si' && this.formulariosDinamicos[0].valid && this.auditoriaInternaSelect.name == 'Si' && this.formulariosDinamicos2[0].valid) {
      this.registerData();
    } else {
      this.solicitudesSrv.setFormValidity(false);
      this.snackbarService.open('Por favor ingresa los datos del servcio correspondiente.', 'Error', 'error');
    }

  }


  registerData(){

    let dataServcioConsultoriaSelect: any = [];
    let valid = false;

    if (this.servcioConsultoriaSelect.name == 'No' && this.auditoriaInternaSelect.name == 'No') {
      valid = true;
    }

    if (this.servcioConsultoriaSelect.name == 'Si') {
      dataServcioConsultoriaSelect =  this.formulariosDinamicos.map((element) =>{
        if (element.valid) {
          valid =  true;
          return {
            idTipoPersona: element.value.tipoRepresentante,
            nombreRepresentante: element.value.nombre,
            nombreAsesor: element.value.nombreAsesor,
            fechaFinalInforme: element.value.fechaRadicado,
            usuarioCreacion: this.rolUser + '-' + this.nameUser,
          }
        } else {
          valid =  false;
          alert ('Por favor válida que los formularios agregados sean correctamente diligenciados o procede a eliminarlo.');
          return false;
        }
      })
    }

    let dataAuditoriaInternaSelect: any = [];

    if (this.auditoriaInternaSelect.name == 'Si') {
      dataAuditoriaInternaSelect =  this.formulariosDinamicos2.map((element) =>{
        if (element.valid) {
          valid =  true;
          return {
            idTipoPersona: element.value.tipoRepresentante2,
            nombreRepresentante: element.value.nombre2,
            nombreAsesor: element.value.nombreAsesor2,
            fechaFinalInforme: element.value.fechaRadicado2,
            usuarioCreacion: this.rolUser + '-' + this.nameUser,
          }
        } else {
          valid =  false;
          alert ('Por favor válida que los formularios agregados sean correctamente diligenciados o procede a eliminarlo.');
          return false;
        }
      })
    }

    if (valid) {
      let data = {
        idSolicitud: this.idSolicitud,
        asesoresGestion: dataServcioConsultoriaSelect,
        asesoresAuditoria: dataAuditoriaInternaSelect,
      };

      this.solicitudesSrv
        .InsertconflictosInteresSolicitud(data)
        .subscribe((data: any) => {
          console.log(data);
          if (data.isSuccess) {
            this.snackbarService.open(data.messages, 'Correcto', 'success');
            this.solicitudesSrv.setFormValidity(true);
            this.solicitudesSrv.setbtnFInalPaso1(true);
          } else {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        });
    }


  }

  onSubmit() {
    console.log(this.formulariosDinamicos);
  }

  next() {
    console.log(this.formulariosDinamicos);
    console.log(this.formulariosDinamicos2);
  }
}
