import { Component, OnInit } from '@angular/core';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';

import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Item, Cities } from 'src/app/core/models/general.model';

@Component({
  selector: 'app-identificacion-organimo',
  templateUrl: './identificacion-organimo.component.html',
  styleUrls: ['./identificacion-organimo.component.scss']
})
export class IdentificacionOrganimoComponent implements OnInit {
  formIdentificacionOrganismo: FormGroup;
  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];


  

constructor(
    private gnralSrv: GeneralhttpService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute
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

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

  onSubmit(){

  }

}
