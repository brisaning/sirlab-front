import { Component, OnInit } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Item, Cities } from 'src/app/core/models/general.model';
import { responseRegister } from 'src/app/core/models/auth.model';


@Component({
  selector: 'app-prevencion-conflictos-interes',
  templateUrl: './prevencion-conflictos-interes.component.html',
  styleUrls: ['./prevencion-conflictos-interes.component.scss']
})
export class PrevencionConflictosInteresComponent implements OnInit {

  conflictosForm: FormGroup;

selectOption = [
  {
    id:0,
    name: 'Si'
  },
  {
    id:1,
    name: 'No'
  }
];

  constructor(
    private route: Router,
    private fb: FormBuilder,
  ) {
    this.conflictosForm = this.fb.group({
      idSolicitud: ['', [Validators.required]],
      lastname: ['', [Validators.required]],
      typeDocument: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }


  onSubmit() {

  }

}
