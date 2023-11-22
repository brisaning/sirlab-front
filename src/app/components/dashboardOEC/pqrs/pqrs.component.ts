import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';

@Component({
  selector: 'app-pqrs',
  templateUrl: './pqrs.component.html',
  styleUrls: ['./pqrs.component.scss']
})
export class PqrsComponent {

  pqrsForm: FormGroup;
  selectedFile: File | null = null;
  srcResult: any;

  constructor(
  private fb: FormBuilder
  )
  {
    this.pqrsForm = this.fb.group({
      type: ['', [Validators.required]],
      organizacionOec: ['', [Validators.required]],
      name: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      descripcion: ['', [Validators.required, Validators.minLength(6)]],
      file: ['', [Validators.required, this.fileValidator]],
    });
  }

  fileValidator(control: FormControl): { [key: string]: any } | null {


    const file = control.value;

    console.log(file);

    if (!file) {
      return { required: true }; // Agregado: Control de archivo requerido
    }

    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf'];
    const extension = file.name ? file.name.substring(file.name.lastIndexOf('.')).toLowerCase() : '';

    if (allowedExtensions.indexOf(extension) === -1) {
      return { accept: true }; // No es una extensión permitida
    }

    return null;
  }

  onFileSelected() {
    const inputNode: any = document.querySelector('#file');

    if (typeof (FileReader) !== 'undefined') {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.srcResult = e.target.result;
      };

      reader.readAsArrayBuffer(inputNode.files[0]);
    }
  }

  onSubmit(){

  }

}
