import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Cities, Item } from 'src/app/core/models/general.model';
import { DataService } from 'src/app/services/common/data.service';

@Component({
  selector: 'app-representante-legal',
  templateUrl: './representante-legal.component.html',
  styleUrls: ['./representante-legal.component.scss']
})
export class RepresentanteLegalComponent {




  constructor(
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private dataService: DataService
  ) {
  }
  form_1 = true;
  form_2 = false;
  contador = 0;

  ngOnInit(): void {
    throw new Error('Method not implemented.');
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

}
