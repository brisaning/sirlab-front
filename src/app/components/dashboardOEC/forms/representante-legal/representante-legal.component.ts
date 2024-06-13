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
      idTipoRepresentante: ['', [Validators.required]],
      identificationNumber: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(10), Validators.pattern('^[0-9]*$'), ]],
      deptoExpidition: ['', Validators.required],
      ciudadExpidition: ['', Validators.required],
      deptoResidencia: ['', Validators.required],
      ciudadResidencia: ['', Validators.required],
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
          this.getCities(data.result.idDepartamentoExpedicion, '2', data.result.idMunicipioExpedicion);
          
          this.getCities2(data.result.idDepartamentoResidencia, '2', data.result.idMunicipioResidencia);
          this.idRepresentante = data.result.idRepresentante;
          this.formRepresentanteLegal.patchValue({
            name: data.result.nombreCompleto,
            identificationNumber: data.result.numeroDocumento,
            idTipoRepresentante: data.result.idTipoRepresentante,
            email1: data.result?.email[0].descripcionEmail,
          })

          const emails = data.result?.email || [];

          for (let i = 1; i < emails.length; i++) {
            if (emails[i].descripcionEmail !== '') {
              this.agregarEmail();
              this.formRepresentanteLegal.patchValue({
                [`email${i + 1}`]: emails[i].descripcionEmail
              });
            }
          } 
        }
      });

    this.solicitudesSrv
      .getDocRepresentante(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.docTitular = data.result?.documentoTitular?.name
          this.docSuplente = data.result?.documentoSuplente?.name
          this.certificadoNombramiento = data.result?.documentoNombremiento?.name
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
          this.cityList = data;
          if (origen=='2') {
            this.formRepresentanteLegal.patchValue({
              deptoExpidition: element,
              ciudadExpidition: ciudad,
            });
          } else {
            console.log(data);
            this.formRepresentanteLegal.patchValue({
              ciudadExpidition: this.cityList[0].idCiudad,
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
              ciudadResidencia: ciudad,
            });
          }else {
            console.log(data);
            this.formRepresentanteLegal.patchValue({
              ciudadResidencia: this.cityList2[0].idCiudad,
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
    console.log(this.formRepresentanteLegal);
    if (event === 'siguiente') {
    
      if (this.contador === 0 && this.formRepresentanteLegal.valid) {
        this.registerPaso1();
      } else if (this.contador === 0 && !this.formRepresentanteLegal.valid) {
        this.snackbarService.open('Pr favor valida la información del formulario', 'Error', 'error');
      }
      if (this.contador === 1) {
        this.ultimoPaso=true;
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
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    let data = {
      idSolicitud: this.idSolicitud,
      IdTipoSolicitud: this.tipoSolicitud,
      representante: {
        idRepresentante: this.idRepresentante,
        nombreCompleto: this.formRepresentanteLegal.value.name,
        idTipoRepresentante:this.formRepresentanteLegal.value.idTipoRepresentante,
        numeroDocumento: this.formRepresentanteLegal.value.identificationNumber,
        idDepartamentoExpedicion: this.formRepresentanteLegal.value.deptoExpidition,
        idMunicipioExpedicion: this.formRepresentanteLegal.value.ciudadExpidition,
        idDepartamentoResidencia: this.formRepresentanteLegal.value.deptoResidencia,
        idMunicipioResidencia: this.formRepresentanteLegal.value.ciudadResidencia,
        idOrganizacion: this.formRepresentanteLegal.value.idOrganizacion,
        fechaCreacion: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
        fechaModificacion: fechaFormateada,
        usuarioModificacion: this.IdUsuario.toString(),
        emails:[this.formRepresentanteLegal.value.email1, this.formRepresentanteLegal.value.email2, this.formRepresentanteLegal.value.email3, this.formRepresentanteLegal.value.email4]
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
        console.log(data);
        if (data.isSuccess) {
          this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
          this.solicitudesSrv.setCurrentStep(3);
        } else {
          this.snackbarService.open('Ha ocurrido un error ' + data.messages, 'Error', 'error');
          this.ultimoPaso=false;
        }
      });
  }

  handleFileChange(base64File: string, namefile = '') {
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);
    if (base64File =='archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File ='';
    } else {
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

  atras(){
    this.contador=0;
  }

  ultimoPaso=false;
  siguiente(){
    this.ultimoPaso = true;
    this.registerPaso2();
  }

}
