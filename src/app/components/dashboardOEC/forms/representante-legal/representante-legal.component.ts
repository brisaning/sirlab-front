import { Component, Input, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { Step } from 'src/app/core/const/steps';
import { Cities } from 'src/app/core/models/general.model';
import { SoporteOrganizacion } from 'src/app/models/organizacion.interface';
import { Email, Representante } from 'src/app/models/representante.interface';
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
  ultimoPaso = false;

  constructor(
    private solicitudService: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private fb: FormBuilder,
    private store: Store,
    private dataService: DataService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute
  ) {
    this.idOrganizacion = this.isAuthenticated.result?.oec?.idOrganizacion;
  }

  ngOnInit() {
    this.solicitudService.setbtnFInalPaso1(false);
    this.solicitudService.setFormValidity(false);
    this.idSolicitud = this.solicitudService.getIdSolicitud().toString();
    this.initRepresentanteForm();

    this.getDepto();

    this.getUserData();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen = params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.formRepresentanteLegal.disable();
      }
    });
    this.solicitudService.getStepFinish().subscribe(step => {
      if (step < 2) {
        this.solicitudService.setStepFinish(2);
      }
    });
  }

  initRepresentanteForm() {
    this.formRepresentanteLegal = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(100)]],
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

    this.solicitudService.ObtenerRepresentanteOrganizacion(idOrganizacion).subscribe((resp: any) => {

      if (!resp.isSuccess) {
        this.snackbarService.open(resp.messages, 'Error', 'error');
        return;
      }

      this.representante = resp.result;
      this.fillRepresentanteForm(this.representante);

      if (this.representante.documentos.hasOwnProperty('documentoNombremiento')) {
        if (this.representante.documentos.documentoNombremiento != null) {
          this.certificadoNombramiento = this.representante.documentos.documentoNombremiento.name ;
          this.soportesRepresentante.push(this.agregarSoporte(this.representante.documentos.documentoNombremiento));
        }
      }
      if (this.representante.documentos.hasOwnProperty('documentoSuplente')) {
        if (this.representante.documentos.documentoSuplente != null) {
          this.docSuplente = this.representante.documentos.documentoSuplente.name ;
          this.soportesRepresentante.push(this.agregarSoporte(this.representante.documentos.documentoSuplente));
        }
      }
      if (this.representante.documentos.hasOwnProperty('documentoTitular')) {
        if (this.representante.documentos.documentoTitular != null) {
          this.docTitular = this.representante.documentos.documentoTitular.name ;
          this.soportesRepresentante.push(this.agregarSoporte(this.representante.documentos.documentoTitular));
        }
      }
    });
  }

  extractFileName(ruta: string) {
    return ruta?.split('/')?.pop()?.split('.').slice(0, -1).join('.');
  }

  agregarSoporte(soporte: any): any {
    if (soporte == null) return;

    soporte.idOrganizacion = this.idOrganizacion;
    soporte.soporte = 2;
    soporte.idUsuario = Number(this.IdUsuario);
    soporte.nombreArchivo = this.extractFileName(soporte.name);
    return soporte;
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
    if (data.emails && data.emails.length > 0) {
      data.emails.forEach((email: any, index: number) => {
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

      switch (this.contador) {
        case Step.Step0:

          if (this.formRepresentanteLegal.invalid) {
            this.snackbarService.open('Por favor valida la información del formulario', 'Error', 'error');
            return;
          }

          if (this.formRepresentanteLegal.touched) {
            this.insertRepresentante();
          } else {
            this.contador++;
          }

          if (Number(this.idSolicitud) === 0) {
            this.ultimoPaso = true;
          } else {
            this.ultimoPaso = false;
          }

          break;
        case Step.Step1:
          break;
      }
    }
    if (event === 'atras') {
      if (this.contador === 0) {
        this.solicitudService.setCurrentStep(1);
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

  insertRepresentante() {
    const representanteForm = this.formRepresentanteLegal.value;
    const emails = representanteForm.emails.map((email: string) => {
      const emailRepresentante: Email = {
        descripcionEmail: email
      };
      return emailRepresentante;
    });

    const representante: Representante = {
      idRepresentante: this.idRepresentante,
      nombreCompleto: representanteForm.name,
      idTipoRepresentante: representanteForm.idTipoRepresentante,
      numeroDocumento: representanteForm.identificationNumber,
      idDepartamentoExpedicion: representanteForm.deptoExpidition,
      idMunicipioExpedicion: representanteForm.ciudadExpidition,
      idDepartamentoResidencia: representanteForm.deptoResidencia,
      idMunicipioResidencia: representanteForm.ciudadResidencia,
      idOrganizacion: this.idOrganizacion,
      emails: emails,
      usuarioCreacion: this.IdUsuario.toString()
    };

    this.solicitudService.insertUpdateRepresentante(representante).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }

      this.snackbarService.open('Los datos del representante han sido guardados correctamente', 'Correcto', 'success');
      this.contador++;
    });
  }

  insertSoporte(soporte: SoporteOrganizacion) {
    this.solicitudService.insertUpdateSoporte(soporte).subscribe((response: any) => {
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

  validFiles() {
    const representanteForm = this.formRepresentanteLegal.value;
    const existeDocTitular = this.soportesRepresentante.some(obj => obj.tipoArchivo === 'Doc_Titular');
    const existeDocSuplente = this.soportesRepresentante.some(obj => obj.tipoArchivo === 'Doc_Suplente');
    const existeDocNombramiento = this.soportesRepresentante.some(obj => obj.tipoArchivo === 'Doc_Nombramiento');

    if (existeDocTitular && representanteForm.idTipoRepresentante == 1) {
      return true;
    } else if ( existeDocSuplente && existeDocNombramiento && representanteForm.idTipoRepresentante !== 1 ) {
      return true;
    } else {
      this.snackbarService.open('Por favor subir los documentos correspondientes', 'Error', 'error');
      return false;
    }
  }

  atras() {
    this.contador = 0;
  }

  siguiente() {
    if (this.ultimoPaso) return;

    if (!this.validFiles()) return;

    this.solicitudService.setCurrentStep(3);
  }
}
