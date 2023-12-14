import { Component, Input, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormGroupDirective,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Cities, Item } from 'src/app/core/models/general.model';
import { DataService } from 'src/app/services/common/data.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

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
  locateexpiditionList: Cities[] = [];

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
  rutFile = '';
  matriculaFile = '';
  certificadoMatriculaFile = '';

  constructor(
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private dataService: DataService
  ) {
    this.formRepresentanteLegal = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6)]],
      tipoRepresentante: ['', [Validators.required, Validators.minLength(6)]],
      expLocation: ['', Validators.required],
      identificationNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(12),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      locateExpidition: ['', Validators.required],
      ciudad: ['', Validators.required],
      email1: ['', [Validators.required, Validators.email]],
      email2: ['', Validators.nullValidator],
      email3: ['', Validators.nullValidator],
      email4: ['', Validators.nullValidator],
    });
  }
  contador = 0;

  ngOnInit() {
    this.getCities();

    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
  }

  onSubmit() {}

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

  getCities() {
    this.gnralSrv.getTypeCities().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.locateexpiditionList = data;
      } else {
        // Manejar el caso de respuesta no exitosa aquí
        //console.error('La solicitud no fue exitosa');
      }
    });
  }

  formChange(event: any) {
    if (event === 'siguiente') {
      if (this.contador === 0 && this.formRepresentanteLegal.valid) {
       this.registerPaso1();
      }
      if (this.contador === 1) {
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

  registerPaso1(){
    let data = {
      idSolicitud: 15,
      representante: {
        idRepresentante: 0,
        nombreCompleto: this.formRepresentanteLegal.value.name,
        idTipoRepresentante: this.formRepresentanteLegal.value.idTipoRepresentante,
        numeroDocumento: 0,
        idDepartamentoExpedicion: 0,
        idMunicipioExpedicion: 0,
        idOrganizacion: 0,
        fechaCreacion: "2023-12-13T22:54:55.946Z",
        usuarioCreacion: "string",
        fechaModificacion: "2023-12-13T22:54:55.946Z",
        usuarioModificacion: "string"
      },
      representanteDocumentacion: null
    };
    this.solicitudesSrv
        .InsertIdentificacionOrganismoSolicitud(data)
        .subscribe((data: any) => {
          console.log(data);
          if (data.isSuccess) {
            alert('Datos guardados exitosamente');
            this.contador++;
          } else {
            alert('Ha ocurrido un error ' + data.messages);
          }
        });
  }

  registerPaso2(){

    this.solicitudesSrv.setbtnFInalPaso1(true);
    this.solicitudesSrv.setFormValidity(true);
  }


  handleFileChange(base64File: string, namefile = '') {
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);

    if (namefile == 'rut') {
      this.rutFile = base64File;
    } else if (namefile == 'camara') {
      this.matriculaFile = base64File;
    }
    if (namefile == 'certificado') {
      this.certificadoMatriculaFile = base64File;
    }

    if (
      this.rutFile != '' &&
      this.matriculaFile != '' &&
      this.certificadoMatriculaFile != ''
    ) {
      this.solicitudesSrv.setFormValidity(true);
      this.solicitudesSrv.setbtnFInalPaso1(true);
    }
  }
}
