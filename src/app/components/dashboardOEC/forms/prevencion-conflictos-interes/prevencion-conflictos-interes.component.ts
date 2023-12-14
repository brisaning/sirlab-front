import { Component, Input, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-prevencion-conflictos-interes',
  templateUrl: './prevencion-conflictos-interes.component.html',
  styleUrls: ['./prevencion-conflictos-interes.component.scss'],
})
export class PrevencionConflictosInteresComponent implements OnInit {

  @Input()
  idSolicitud!: string;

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
      name: 'Principal Titular',
    },
    {
      id: 2,
      name: 'Suplente',
    },
    {
      id: 3,
      name: 'Apoderado',
    },
  ];

  constructor(
    private route: Router,
    private fb: FormBuilder,
    private solicitudesSrv: SolicitudesService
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
    console.log(this.idSolicitud);
    this.solicitudesSrv.setFormValidity(false);
    this.solicitudesSrv.setbtnFInalPaso1(false);
  }

  onChangePregunta() {
    // Lógica para manejar el cambio de la opción seleccionada
    console.log('Opción seleccionada:', this.servcioConsultoriaSelect);
    // Puedes llamar a la función 'change(pregunta)' aquí si es necesario.
    // change(this.servcioConsultoriaSelect);
    if (this.servcioConsultoriaSelect.name=='No' && this.auditoriaInternaSelect.name =='No') {
      this.solicitudesSrv.setFormValidity(true);
    } else {
      this.solicitudesSrv.setFormValidity(false);
    }
  }

  changeForm(){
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
      alert('Solo se permiten 4 formularios.');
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
      alert('Solo se permiten 4 formularios.');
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

  onSubmit() {
    console.log(this.formulariosDinamicos);
  }

  next() {
    console.log(this.formulariosDinamicos);
    console.log(this.formulariosDinamicos2);
  }
}
