import { Component, Input, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { Cities } from 'src/app/core/models/general.model';
import { SoporteOrganizacion } from 'src/app/models/organizacion.interface';
import { DataService } from 'src/app/services/common/data.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';

@Component({
  selector: 'app-representante-legal',
  templateUrl: './representante-legal.component.html',
  styleUrls: ['./representante-legal.component.scss'],
})
export class RepresentanteLegalComponent implements OnInit {

  @Input() idSolicitud!: string;
  @Input() tipoSolicitud!: number;

  idRepresentante = 0;
  representante: any;
  formRepresentanteLegal!: FormGroup;
  contadorEMailForm1: number[] = [1];


  departamentos: Cities[] = [];
  ciudadesExpedicion: Cities[] = [];
  departamentosExpedicion: Cities[] = [];
  ciudadesResidencia: Cities[] = [];
  departamentosResidencia: Cities[] = [];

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
  docTitular = '';
  docSuplente = '';
  certificadoNombramiento = '';
  contador = 0;

  idOrganizacion = 0;
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  IdUsuario = '';
  tipoRespresentanteSelect = 0;
  origen: any;
  maxEmails = 4;
  soportesRepresentante: SoporteOrganizacion[] = [];
  documentosRepresentante: any;

  constructor(
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private fb: FormBuilder,
    private store: Store,
    private dataService: DataService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute
  ) {
    this.idOrganizacion = this.isAuthenticated.result?.oec?.idOrganizacion;
   }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);
      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit() {
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.initRepresentanteForm();

    this.getDepto();

    this.getUserData();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen = params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.formRepresentanteLegal.disable();
      }
    });
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 2) {
        this.solicitudesSrv.setStepFinish(2);
      }
    });
  }

  initRepresentanteForm() {
    this.formRepresentanteLegal = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(50), this.noSpecialCharsValidator()]],
      idTipoRepresentante: ['', [Validators.required]],
      identificationNumber: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      deptoExpidition: ['', Validators.required],
      ciudadExpidition: ['', Validators.required],
      deptoResidencia: ['', Validators.required],
      ciudadResidencia: ['', Validators.required],
      autorizoEmail: [true, [Validators.requiredTrue]],
      emails: this.fb.array([])
    });

    this.agregarEmailRepresentante()
  }

  //#region EMAILS
  get emails(): FormArray {
    return this.formRepresentanteLegal.get('emails') as FormArray;
  }

  crearEmailFormControl() {
    return this.fb.control('', [Validators.required, Validators.email]);
  }

  agregarEmailRepresentante(): void {
    if (this.emails.length < this.maxEmails) {
      this.emails.push(this.crearEmailFormControl());
    }
  }

  eliminarEmailRepresentante(index: number): void {
    this.emails.removeAt(index);
  }
  //#endregion


  getDepto() {
    this.gnralSrv.getAllDepartamento().subscribe((data) => {

      if (data === undefined) {
        this.snackbarService.open('No se pudo consultar la lista de departamentos.', 'Error', 'error');
        return;
      }

      this.departamentos = data;
      this.ObtenerRepresentante();
    });
  }

  ObtenerRepresentante() {

    const idOrganizacion = this.isAuthenticated.result?.oec?.idOrganizacion;

    if (!idOrganizacion) return;

    this.solicitudesSrv.ObtenerRepresentanteOrganizacion(idOrganizacion).subscribe((resp: any) => {

      if (!resp.isSuccess) {
        this.snackbarService.open(resp.messages, 'Error', 'error');
        return;
      }

      this.representante = resp.result;
      this.fillRepresentanteForm(this.representante);
      console.log(this.representante);
    });
  }

  fillRepresentanteForm(data: any): void {
    this.initRepresentanteForm();
    this.idRepresentante = data.idRepresentante;

    this.formRepresentanteLegal.patchValue({
      name: data.nombreCompleto,
      idTipoRepresentante: data.idTipoRepresentante,
      identificationNumber: data.numeroDocumento,
      autorizoEmail: true,
    });

    this.emails.clear();
    if (data.email && data.email.length > 0) {
      data.email.forEach((email: any, index: number) => {
        if (index < this.maxEmails) {
          this.emails.push(this.fb.control(email.descripcionEmail, [Validators.required, Validators.email]));
        }
      });
    } else {
      this.agregarEmailRepresentante();
    }

    this.getCities(data.idDepartamentoExpedicion, '2', data.idMunicipioExpedicion);

    this.getCities2(data.idDepartamentoResidencia, '2', data.idMunicipioResidencia);
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  onSubmit() { }

  agregarEmail() {
    if (this.contadorEMailForm1.length < 4) {
      const nuevoIndice = this.contadorEMailForm1.length + 1;
      const emailControlName = `email${nuevoIndice}`;

      const newEmailControl = this.fb.control('', [Validators.email]);
      this.formRepresentanteLegal.addControl(emailControlName, newEmailControl);

      this.contadorEMailForm1.push(nuevoIndice);
    }
  }

  eliminarEmail(index: number) {
    const emailControlName = `email${index + 1}`;
    this.formRepresentanteLegal.removeControl(emailControlName);
    this.contadorEMailForm1 = this.contadorEMailForm1.filter(
      (i) => i !== index + 1
    );
  }

  async getCities(element: any, origen = '1', ciudad = '0') {
    let IdDpep = origen == '1' ? element.value : element;
    return new Promise<void>((resolve, reject) => {
      this.gnralSrv.getCiudadByDeptoId(IdDpep).subscribe((data) => {
        if (data !== undefined) {
          this.ciudadesExpedicion = data;
          if (origen == '2') {
            this.formRepresentanteLegal.patchValue({
              deptoExpidition: element,
              ciudadExpidition: ciudad,
            });
          } else {
            this.formRepresentanteLegal.patchValue({
              ciudadExpidition: this.ciudadesExpedicion[0].idCiudad,
            });
          }
          resolve();
        } else {
          reject("La solicitud no fue exitosa");
        }
      });

    });
  }

  getCities2(element: any, origen = '1', ciudad = '0') {
    let IdDpep = origen == '1' ? element.value : element;
    return new Promise<void>((resolve, reject) => {
      this.gnralSrv.getCiudadByDeptoId(IdDpep).subscribe((data) => {
        if (data !== undefined) {
          this.ciudadesResidencia = data;
          if (origen == '2') {
            this.formRepresentanteLegal.patchValue({
              deptoResidencia: element,
              ciudadResidencia: ciudad,
            });
          } else {
            this.formRepresentanteLegal.patchValue({
              ciudadResidencia: this.ciudadesResidencia[0].idCiudad,
            });
          }
          resolve();
        } else {
          reject("La solicitud no fue exitosa");
        }
      });

    });
  }


  formChange(event: any) {

    if (event === 'siguiente') {

      if (this.formRepresentanteLegal.invalid) {
        this.snackbarService.open('Pr favor valida la información del formulario', 'Error', 'error');
        return;
      }

      if (this.contador === 0) {
        if (this.formRepresentanteLegal.touched) {
          this.registerPaso1();
        } else {
          this.contador++;
        }
      }

      if (this.contador === 1) {
        this.ultimoPaso = true;
        this.registerPaso2();
      }
    }
    if (event === 'atras') {
      if (this.contador === 0) {
        this.solicitudesSrv.setCurrentStep(1);
      }
      if (this.contador === 1) {
        this.contador--;
      }
    }

    if (event === 'continuar') {
      const data = 'step2_complete';
      this.dataService.setSharedData(data);
    }
  }

  registerPaso1() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    const emails = this.formRepresentanteLegal.value.emails.map((email: string) => email);
    let data = {
      idSolicitud: this.idSolicitud,
      idTipoSolicitud: this.tipoSolicitud,
      representante: {
        idRepresentante: this.idRepresentante,
        nombreCompleto: this.formRepresentanteLegal.value.name,
        idTipoRepresentante: this.formRepresentanteLegal.value.idTipoRepresentante,
        numeroDocumento: this.formRepresentanteLegal.value.identificationNumber,
        idDepartamentoExpedicion: this.formRepresentanteLegal.value.deptoExpidition,
        idMunicipioExpedicion: this.formRepresentanteLegal.value.ciudadExpidition,
        idDepartamentoResidencia: this.formRepresentanteLegal.value.deptoResidencia,
        idMunicipioResidencia: this.formRepresentanteLegal.value.ciudadResidencia,
        idOrganizacion: this.idOrganizacion,
        fechaCreacion: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
        fechaModificacion: fechaFormateada,
        usuarioModificacion: this.IdUsuario.toString(),
        emails: emails
      },
      representanteDocumentacion: null
    };

    this.solicitudesSrv
      .InsertRepresentanteLegalSolicitud(data)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
          this.contador++;
        } else {
          this.snackbarService.open('Ha ocurrido un error ' + data.messages, 'Error', 'error');
        }
      });
  }

  registerPaso2() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    let data = {
      idSolicitud: this.idSolicitud,
      IdTipoSolicitud: this.tipoSolicitud,
      representante: null,
      representanteDocumentacion: {
        idRepresentante: this.idRepresentante,
        usuarioCreacion: this.IdUsuario.toString(),
        documentoTitular: {
          name: 'titular',
          base64: this.docTitular,
          tipoArchivo: 'pdf',
        },
        documentoSuplente: {
          name: 'suplente',
          base64: this.docSuplente,
          tipoArchivo: 'pdf',
        },
        DocumentoNombremiento: {
          name: 'suplente',
          base64: this.certificadoNombramiento,
          tipoArchivo: 'pdf',
        }
      }
    };

    if (this.docTitular != '' && this.formRepresentanteLegal.value.tipoRepresentante == 1) {
      this.enviarData(data);
    } else if (
      this.docSuplente != '' &&
      this.certificadoNombramiento != '' &&
      this.formRepresentanteLegal.value.tipoRepresentante !== 1
    ) {
      this.enviarData(data);
    } else {
      this.snackbarService.open('Por favor subir los documentos correspondientes', 'Error', 'error');
    }
  }

  enviarData(data: any) {
    this.solicitudesSrv
      .InsertRepresentanteLegalSolicitud(data)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
          this.solicitudesSrv.setCurrentStep(3);
        } else {
          this.snackbarService.open('Ha ocurrido un error ' + data.messages, 'Error', 'error');
          this.ultimoPaso = false;
        }
      });
  }

  insertSoporte(soporte: SoporteOrganizacion) {
    this.solicitudesSrv.insertUpdateSoporte(soporte).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }

      this.snackbarService.open('El documento ha sido guardado correctamente. ', 'Correcto', 'success');
    });
  }

  addFile(base64File: string, fileName: string): void {

    if (base64File == 'archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File = '';
      return;
    }

    let tipoArchivo = '';

    switch (fileName) {
      case 'docTitular':
        tipoArchivo = 'Doc_Titular';
        break;
      case 'docSuplente':
        tipoArchivo = 'Doc_Suplente';
        break;
      case 'certificadoNombramiento':
        tipoArchivo = 'Doc_Nombramiento';
        break;
    }

    this.soportesRepresentante = this.soportesRepresentante.filter(element => element.tipoArchivo !== tipoArchivo);

    const nombreArchivo = `${tipoArchivo}_REP_${this.idRepresentante}`;
    const soporte: SoporteOrganizacion = {
      name: '',
      idOrganizacion: this.idOrganizacion,
      soporte: 2,
      idUsuario: Number(this.IdUsuario),
      tipoArchivo: tipoArchivo,
      nombreArchivo: nombreArchivo,
      extension: 'pdf',
      base64: base64File
    }

    this.soportesRepresentante.push(soporte);

    this.insertSoporte(soporte);
  }

  atras() {
    this.contador = 0;
  }

  ultimoPaso = false;
  siguiente() {
    this.ultimoPaso = true;
    this.registerPaso2();
  }
}
