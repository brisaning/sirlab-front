import { Component, Input, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Cities, Item } from 'src/app/core/models/general.model';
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
  @Input()
  idSolicitud!: string;

  formRepresentanteLegal: FormGroup;
  contadorEMailForm1: number[] = [1];
  cityList: Cities[] = [];
  deptoList: Cities[] = [];

  cityList2: Cities[] = [];
  deptoList2: Cities[] = [];
  idRepresentante = 0;
  tipoRepSelect = { id: 0, name: '' };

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

  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  IdUsuario = '';
  tipoRespresentanteSelect = 0;
  @Input()
  tipoSolicitud!: number;
  origen: any;

  constructor(
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private fb: FormBuilder,
    private store: Store,
    private dataService: DataService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute
  ) {
    this.formRepresentanteLegal = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(50), this.noSpecialCharsValidator()]],
      tipoRepresentante: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10)]],
      identificationNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(10),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      deptoExpidition: ['', Validators.required],
      cidadExpidition: ['', Validators.required],
      deptoResidencia: ['', Validators.required],
      cidadResidencia: ['', Validators.required],
      email1: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      email2: ['', Validators.nullValidator],
      email3: ['', Validators.nullValidator],
      email4: ['', Validators.nullValidator],
      autorizoEmail: [true, [Validators.requiredTrue]]
    });
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);
      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit() {
    this.getDepto();
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.getUserData();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen = params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.formRepresentanteLegal.disable();
      }
    });
    this.getDataSolicitud();
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 2) {
        this.solicitudesSrv.setStepFinish(2);
      }
    });
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    //console.log(isSol,this.tipoSolicitud);
    this.solicitudesSrv
      .getRepresentante(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          //console.log(data);
          this.getCities(data.result.idDepartamentoExpedicion, '2', data.result.idMunicipioExpedicion);
          
          this.getCities2(data.result.idDepartamentoExpedicion, '2', data.result.idMunicipioExpedicion);
          this.formRepresentanteLegal.patchValue({
            deptoResidencia: data.result.idDepartamentoExpedicion,
            cidadResidencia: data.result.idMunicipioExpedicion,
          });
          this.formRepresentanteLegal.patchValue({
            name: data.result.nombreCompleto,
            tipoRepresentante: data.result.idTipoRepresentante,
            identificationNumber: data.result.numeroDocumento,
            email1: data.result?.email[0],
            email2: data.result?.email[1],
            email3: data.result?.email[2],
            email4: data.result?.email[3]
          })
          this.tipoRepSelect = { id: 1, name: 'Principal Titular', };
        }
      });

    this.solicitudesSrv
      .getDocRepresentante(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.docTitular = data.result?.documentoTitular.name
          this.docSuplente = data.result?.documentoSuplente.name
          this.certificadoNombramiento = data.result?.documentoNombremiento.name
        }
      });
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

  async getCities(element: any, origen='1', ciudad='0') {
    console.log(element, ciudad);
    let IdDpep = origen=='1' ? element.value : element;
    return new Promise<void>((resolve, reject) => {
      this.gnralSrv.getCiudadByDeptoId(IdDpep).subscribe((data) => {
        if (data !== undefined) {
          //console.log(data);
          this.cityList = data;
          if (origen=='2') {
            this.formRepresentanteLegal.patchValue({
              deptoExpidition: element,
              cidadExpidition: ciudad,
            });
          }
          resolve();
        } else {
          reject("La solicitud no fue exitosa");
        }
      });

    });
  }

  getCities2(element: any, origen='1', ciudad='0') {
    console.log(element, ciudad);
    let IdDpep = origen=='1' ? element.value : element;
    return new Promise<void>((resolve, reject) => {
      this.gnralSrv.getCiudadByDeptoId(IdDpep).subscribe((data) => {
        if (data !== undefined) {
          //console.log(data);
          this.cityList2 = data;
          if (origen=='2') {
            this.formRepresentanteLegal.patchValue({
              deptoResidencia: element,
              cidadResidencia: ciudad,
            });
          }
          resolve();
        } else {
          reject("La solicitud no fue exitosa");
        }
      });

    });
  }

  getDepto() {
    this.gnralSrv.getAllDepartamento().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.deptoList = data;
        this.deptoList2 = data;
      } else {
        // Manejar el caso de respuesta no exitosa aquí
        //console.error('La solicitud no fue exitosa');
      }
    });
  }

  formChange(event: any) {
    if (event === 'siguiente') {
      if (this.origen == 'verSolicitud') {
        this.contador++
        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      }
      if (this.contador === 0 && this.formRepresentanteLegal.valid) {
        this.registerPaso1();
      } else if (this.contador === 0 && !this.formRepresentanteLegal.valid) {
        this.snackbarService.open('Pr favor valida la información del formulario', 'Error', 'error');
      }
      if (this.contador === 1) {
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
    console.log('paSO 1');
    /*  this.tipoRespresentanteSelect =
       this.formRepresentanteLegal.value.idRepresentante; */
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    let data = {
      idSolicitud: this.idSolicitud,
      IdTipoSolicitud: this.tipoSolicitud,
      representante: {
        idRepresentante: this.formRepresentanteLegal.value.tipoRepresentante,
        nombreCompleto: this.formRepresentanteLegal.value.name,
        idTipoRepresentante:
          this.formRepresentanteLegal.value.idTipoRepresentante,
        numeroDocumento: this.formRepresentanteLegal.value.identificationNumber,
        idDepartamentoExpedicion:
          this.formRepresentanteLegal.value.deptoExpidition,
        idMunicipioExpedicion:
          this.formRepresentanteLegal.value.cidadExpidition,
        idDepartamentoRecidencia:
          this.formRepresentanteLegal.value.deptoExpidition,
        idMunicipioRecidencia:
          this.formRepresentanteLegal.value.cidadExpidition,
        fechaCreacion: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
        fechaModificacion: fechaFormateada,
        usuarioModificacion: this.IdUsuario.toString(),
      },
      representanteDocumentacion: null
    };
    this.solicitudesSrv
      .InsertRepresentanteLegalSolicitud(data)
      .subscribe((data: any) => {
        console.log(data);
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
        idRepresentante: 0,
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
        console.log(data);
        if (data.isSuccess) {
          this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
          this.solicitudesSrv.setbtnFInalPaso1(true);
          this.solicitudesSrv.setFormValidity(true);
        } else {
          this.snackbarService.open('Ha ocurrido un error ' + data.messages, 'Error', 'error');
        }
      });
  }

  handleFileChange(base64File: string, namefile = '') {
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);

    if (namefile == 'docTitular') {
      this.docTitular = base64File;
    } else if (namefile == 'docSuplente') {
      this.docSuplente = base64File;
    }
    if (namefile == 'certificadoNombramiento') {
      this.certificadoNombramiento = base64File;
    }

    if (
      this.docTitular != '' &&
      this.docSuplente != '' &&
      this.certificadoNombramiento != ''
    ) {
      /*  this.solicitudesSrv.setFormValidity(true);
      this.solicitudesSrv.setbtnFInalPaso1(true); */
    }
  }
}
