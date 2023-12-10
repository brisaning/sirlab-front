import { Component, Input, OnInit } from '@angular/core';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';
import { DataService } from 'src/app/services/common/data.service';

import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Item, Cities } from 'src/app/core/models/general.model';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-identificacion-organimo',
  templateUrl: './identificacion-organimo.component.html',
  styleUrls: ['./identificacion-organimo.component.scss']
})
export class IdentificacionOrganimoComponent implements OnInit {

  @Input()
  idSolicitud!: string;

  formIdentificacionOrganismo: FormGroup;
  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private dataService: DataService
  ) {
    this.formIdentificacionOrganismo = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6)]],
      lastname: ['', [Validators.required, Validators.minLength(6)]],
      typeDocument: ['', Validators.required],
      numdDocumento: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      locateexpidition: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      authorizemessages: [null, [Validators.requiredTrue]],
      termsandconditions: [null, [Validators.requiredTrue]],
    });
  }
  form_1 = true;
  form_2 = false;
  form_3 = false;
  contador = 0;

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  onSubmit() {

  }

  cancelar(){
    this.formIdentificacionOrganismo.reset();
  }

  formChange(event: any) {
    if (event === 'siguiente') {
      this.contador++;
      if (this.contador === 1) {
        this.form_1 = false;
        this.form_2 = true;
        this.form_3 = false
      }
      if (this.contador === 2) {
        this.form_1 = false;
        this.form_2 = false;
        this.form_3 = true
        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      }
    }
    if (event === 'atras') {
      this.contador--;
      if (this.contador === 0) {
        this.form_1 = true;
        this.form_2 = false;
        this.form_3 = false
      }
      if (this.contador === 1) {
        this.form_1 = false;
        this.form_2 = true;
        this.form_3 = false
      }
    }

    if (event === 'continuar') {
      const data = 'step1_complete';
      this.dataService.setSharedData(data);
    }

  }

}
