import { Component, Input, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';
import { DateAdapter } from '@angular/material/core';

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
  consultoriaForms: FormGroup[] = [];
  auditoriaForms: FormGroup[] = [];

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
  IdUsuario = '';
  idOrganizacion = 0;

  constructor(
    private store: Store,
    private fb: FormBuilder,
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute,
    private dateAdapter: DateAdapter<Date>,
  ) {
    this.conflictosForm = this.fb.group({
      idSolicitud: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      typeDocument: ['', Validators.required],
    });

    this.dateAdapter.setLocale('en-GB');
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  origen: any;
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
    this.getDataSolicitud();

    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen = params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      }
    });
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 3) {
        this.solicitudesSrv.setStepFinish(3);
      }
    });
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .getConflictoInteres(4, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.organizarData(data);

          this.solicitudesSrv.setFormValidity(true);
          this.solicitudesSrv.setbtnFInalPaso1(true);
        } else {

        }
      });
  }

  organizarData(data: any) {
    let asesoresGestion: any[] = data.result.asesoresGestion;
    let asesoresAuditoria: any[] = data.result.asesoresAuditoria;
    if (asesoresGestion.length > 0) {
      this.servcioConsultoriaSelect = this.selectOption[0];

      for (let i = 0; i < asesoresGestion.length; i++) {
        const data = asesoresGestion[i];
        if (i > 0) {
          this.agregarNuevoFormulario(data);
        } else {
          this.consultoriaForms[0].patchValue({
            nombre: data.nombreRepresentante,
            tipoRepresentante: data.idTipoPersona,
            nombreAsesor: data.nombreAsesor,
            fechaRadicado: data.fechaFinalInforme,
          });
        }
      }

    } else {
      this.servcioConsultoriaSelect = this.selectOption[1];
    }

    if (asesoresAuditoria.length > 0) {
      this.auditoriaInternaSelect = this.selectOption[0];
      for (let i = 0; i < asesoresAuditoria.length; i++) {
        const data = asesoresAuditoria[i];
        if (i > 0) {
          this.agregarNuevoFormulario2(data);
        } else {
          this.auditoriaForms[0].patchValue({
            nombre2: data.nombreRepresentante,
            tipoRepresentante2: data.idTipoPersona,
            nombreAsesor2: data.nombreAsesor,
            fechaRadicado2: data.fechaFinalInforme,
          });
        }
      }
    } else {
      this.auditoriaInternaSelect = this.selectOption[1];
    }

  }

  onChangePregunta() {
  }

  changeForm() {
  }

  agregarNuevoFormulario(datos: any = '') {
    if (this.consultoriaForms.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        nombre: [datos.nombreRepresentante || '',
        [Validators.required, Validators.minLength(6), Validators.maxLength(50)]
        ],
        tipoRepresentante: [datos.idTipoPersona || '', Validators.required],
        nombreAsesor: [datos.nombreAsesor || '',
        [Validators.required, Validators.minLength(6), Validators.maxLength(50)]
        ],
        fechaRadicado: [datos.fechaFinalInforme || '', Validators.required]
      });

      this.consultoriaForms.push(nuevoFormulario);
    } else {
      this.snackbarService.open('Solo se permite agregar máximo 4 formularios', 'Error', 'error');
    }
  }

  agregarNuevoFormulario2(datos: any = '') {
    if (this.auditoriaForms.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        nombre2: [
          datos.nombreRepresentante || '',
          [Validators.required, Validators.minLength(6), Validators.maxLength(50)]
        ],
        tipoRepresentante2: [datos.idTipoPersona || '', Validators.required],
        nombreAsesor2: [
          datos.nombreAsesor || '',
          [Validators.required, Validators.minLength(6), Validators.maxLength(50)]
        ],
        fechaRadicado2: [datos.fechaFinalInforme || '', Validators.required]
      });

      this.auditoriaForms.push(nuevoFormulario);
    } else {
      this.snackbarService.open('Solo se permite agregar máximo 4 formularios', 'Error', 'error');
    }
  }

  eliminarFormulario(index: number) {
    if (this.consultoriaForms.length > 1) {
      this.consultoriaForms.splice(index, 1);
    }
  }

  eliminarFormulario2(index: number) {
    if (this.auditoriaForms.length > 1) {
      this.auditoriaForms.splice(index, 1);
    }
  }

  enviarPeticion(evento: string) {
    let consultoriaValid = true;
    let consultoriaTouched = false;

    let auditoriaValid = true;
    let auditoriaTouched = false;

    if (this.consultoriaForms.length > 0) {
      consultoriaValid = this.consultoriaForms.every((form: FormGroup) => form.valid);
      consultoriaTouched = this.consultoriaForms.some((form: FormGroup) => form.touched);
    }

    if (this.auditoriaForms.length > 0) {
      auditoriaValid = this.auditoriaForms.every((form: FormGroup) => form.valid);
      auditoriaTouched = this.auditoriaForms.some((form: FormGroup) => form.touched);
    }
    
    if (this.servcioConsultoriaSelect.name == 'No' && this.auditoriaInternaSelect.name == 'No') {
      this.registerData(evento);
    } else if (this.servcioConsultoriaSelect.name == 'No' && this.auditoriaInternaSelect.name == 'Si') {

      if (auditoriaValid && !auditoriaTouched) {
        this.solicitudesSrv.setCurrentStep(4);
      } else {
        this.registerData(evento);
      }

    } else if (this.servcioConsultoriaSelect.name == 'Si' && this.auditoriaInternaSelect.name == 'No') {

      if (consultoriaValid && !consultoriaTouched) {
        this.solicitudesSrv.setCurrentStep(4);
      } else {
        this.registerData(evento);
      }

    } else if (this.servcioConsultoriaSelect.name == 'Si' && this.auditoriaInternaSelect.name == 'Si') {

      if ((auditoriaValid && consultoriaValid) && (!auditoriaTouched && !consultoriaTouched)) {
        this.solicitudesSrv.setCurrentStep(4);
      } else {
        this.registerData(evento);
      }
    } else {
      this.solicitudesSrv.setFormValidity(false);
      this.snackbarService.open('Por favor ingresa los datos del servcio correspondiente.', 'Error', 'error');
    }
  }

  validateForms(): boolean {

    let isValidForm = false;

    if (this.servcioConsultoriaSelect.name == 'No' && this.auditoriaInternaSelect.name == 'No') {
      return true;
    }

    if (this.servcioConsultoriaSelect.name == 'Si') {

      this.consultoriaForms.forEach((form: FormGroup) => {
        form.markAllAsTouched();
        form.updateValueAndValidity();
      });

      const consultoriaFormsValid = this.consultoriaForms.every((form: FormGroup) => form.valid);
      if (!consultoriaFormsValid) {
        this.snackbarService.open('Revise que la información de los formularios de servicios de consultoría/asesoría esté correctamente diligenciada.', 'Error', 'error');
        return false;
      } else {
        isValidForm = true;
      }
    }

    if (this.auditoriaInternaSelect.name == 'Si') {

      this.auditoriaForms.forEach((form: FormGroup) => {
        form.markAllAsTouched();
        form.updateValueAndValidity();
      });

      const auditoriaFormsValid = this.auditoriaForms.every((form: FormGroup) => form.valid);
      if (!auditoriaFormsValid) {
        this.snackbarService.open('Revise que la información de los formularios de servicios de auditoría interna del Sistema de Gestión esté correctamente diligenciada.', 'Error', 'error');
        return false;
      } else {
        isValidForm = true;
      }
    }

    return isValidForm;
  }

  registerData(evento: string) {

    let valid = false;

    valid = this.validateForms();

    if (!valid) return;

    let dataServcioConsultoriaSelect: any = [];
    if (this.servcioConsultoriaSelect.name == 'Si') {
      dataServcioConsultoriaSelect = this.consultoriaForms.map((element) => {
        return {
          idTipoPersona: element.value.tipoRepresentante,
          nombreRepresentante: element.value.nombre,
          nombreAsesor: element.value.nombreAsesor,
          fechaFinalInforme: element.value.fechaRadicado,
          usuarioCreacion: this.IdUsuario.toString(),
        }
      });
    }

    let dataAuditoriaInternaSelect: any = [];
    if (this.auditoriaInternaSelect.name == 'Si') {
      dataAuditoriaInternaSelect = this.auditoriaForms.map((element) => {
        return {
          idTipoPersona: element.value.tipoRepresentante2,
          nombreRepresentante: element.value.nombre2,
          nombreAsesor: element.value.nombreAsesor2,
          fechaFinalInforme: element.value.fechaRadicado2,
          usuarioCreacion: this.IdUsuario.toString(),
        }
      });
    }

    let data = {
      idSolicitud: this.idSolicitud,
      asesoresGestion: dataServcioConsultoriaSelect,
      asesoresAuditoria: dataAuditoriaInternaSelect,
    };

    this.solicitudesSrv.InsertconflictosInteresSolicitud(data)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open(data.messages, 'Correcto', 'success');
          if (evento == 'siguiente') {
            this.solicitudesSrv.setCurrentStep(4);
          }
        } else {
          this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
        }
      });
  }

  onSubmit() { }

  atras() {
    this.solicitudesSrv.setCurrentStep(2);
  }

  siguiente() {
    this.solicitudesSrv.setCurrentStep(4);
  }
}
