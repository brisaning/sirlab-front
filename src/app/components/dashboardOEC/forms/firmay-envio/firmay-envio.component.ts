import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-firmay-envio',
  templateUrl: './firmay-envio.component.html',
  styleUrls: ['./firmay-envio.component.scss']
})
export class FirmayEnvioComponent {

  @Input()
  idSolicitud!: string;

  responsableForm: FormGroup;

  constructor(
    private route: Router,
    private fb: FormBuilder,
  ) {
    this.responsableForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      cargo: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onFileSelected() {

  }

  onSubmit(){

  }
}
