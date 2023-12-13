import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Cities, Item } from 'src/app/core/models/general.model';
import { DataService } from 'src/app/services/common/data.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-representante-legal',
  templateUrl: './representante-legal.component.html',
  styleUrls: ['./representante-legal.component.scss']
})
export class RepresentanteLegalComponent implements OnInit {

  @Input()
  idSolicitud!: string;

  formRepresentanteLegal: FormGroup;
  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];


  constructor(
    private solicitudesSrv: SolicitudesService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private dataService: DataService
  ) {
    this.formRepresentanteLegal = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6)]],
      typeRep: ['', [Validators.required, Validators.minLength(6)]],
      expLocation: ['', Validators.required],
      identificationNumber: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      locateExpidition: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }
  form_1 = true;
  form_2 = false;
  contador = 0;

  ngOnInit() {

  }

  onSubmit() {

  }

  formChange(event: any) {
    if (event === 'siguiente') {
      this.contador++;
      if (this.contador === 1) {
        this.form_1 = false;
        this.form_2 = true;
      }
      if (this.contador === 2) {
        this.form_1 = false;
        this.form_2 = false;
      }
    }
    if (event === 'atras') {
      this.contador--;
      if (this.contador === 0) {
        this.form_1 = true;
        this.form_2 = false;
      }
      if (this.contador === 1) {
        this.form_1 = false;
        this.form_2 = true;
      }
    }

    if (event === 'continuar') {
      const data = 'step2_complete';
      this.dataService.setSharedData(data);
    }

  }

  rutFile = '';
  matriculaFile = '';
  certificadoMatriculaFile = ''

  handleFileChange(base64File: string, namefile = '') {
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);

    if (namefile == 'rut') {
      this.rutFile = base64File;
    } else if (namefile == 'camara') {
      this.matriculaFile = base64File;
    } if (namefile == 'certificado') {
      this.certificadoMatriculaFile = base64File;
    }

    if (this.rutFile != '' && this.matriculaFile != '' && this.certificadoMatriculaFile != '') {
      this.solicitudesSrv.setFormValidity(true);
      this.solicitudesSrv.setbtnFInalPaso1(true);
    }


  }

}
