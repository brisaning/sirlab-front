import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Item, cargeFile } from 'src/app/core/models/general.model';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';

@Component({
  selector: 'app-pqrs',
  templateUrl: './pqrs.component.html',
  styleUrls: ['./pqrs.component.scss']
})
export class PqrsComponent implements OnInit{

  @ViewChild('fileInput', { static: false })
  fileInput!: ElementRef<HTMLInputElement>;


  pqrsForm: FormGroup;
  selectedFile: File | null = null;
  srcResult: any;
  dataFile:cargeFile[]=[];
  filesname:string[] = [];
  typeQueja:Item[]=[]

  constructor(
  private fb: FormBuilder,
  public gnrSrv : GeneralhttpService
  )
  {
    this.pqrsForm = this.fb.group({
      type: ['', [Validators.required]],
      organizacionOec: ['', [Validators.required]],
      name: ['', [Validators.required, Validators.minLength(6)]],
      email: ['', [Validators.required, Validators.email]],
      descripcion: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
   this.getTipoQuejas();
  }

  getTipoQuejas(){
    this.gnrSrv.getAllTipoQuejas().subscribe(data=>{
      if (data) {
        console.log(data);
        this.typeQueja = data.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.id
          };
        });
      }
     })
  }



  fileValidator(control: FormControl): { [key: string]: any } | null {


    const file = control.value;

    console.log(file);

    if (!file) {
      return { required: false }; // Agregado: Control de archivo requerido
    }

    const allowedExtensions = ['.jpg', '.jpeg', '.png', '.pdf'];
    const extension = file.name ? file.name.substring(file.name.lastIndexOf('.')).toLowerCase() : '';

    if (allowedExtensions.indexOf(extension) === -1) {
      return { accept: true }; // No es una extensión permitida
    }

    return null;
  }


  onFileSelected() {
    this.dataFile = [];
    this.filesname = [];

    if (this.fileInput && this.fileInput.nativeElement.files) {
      const files = this.fileInput.nativeElement.files;

      const promises = [];

      for (let i = 0; i < files.length; i++) {
        promises.push(this.readFile(files[i], i));
      }

      Promise.all(promises)
        .then(() => {
          // Aquí puedes manejar this.dataFile después de que se han cargado todos los archivos
          console.log(this.dataFile);
        })
        .catch(error => {
          console.error('Error al leer archivos:', error);
        });
    }
  }


  readFile(file: File, index: number): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = (e: any) => {
        this.filesname.push(file.name);
        const base64Result = e.target.result;
        const filesdata: cargeFile = {
          idDocumentosFlujo: index,
          idFlujoTrabajo: 1,
          radicado: '',
          descripcion: file.name,
          camino: '',
          docBase64: base64Result
        };
        this.dataFile.push(filesdata);
        resolve();
      };

      reader.onerror = (error) => {
        reject(error);
      };

      reader.readAsDataURL(file);
    });
  }


  onSubmit(){
    let dataSentPqrs = {
      idQuejas: 1,
      idTypoQueja: 1,
      idOrganizacion: 1,
      descripcion: '',
      caminoDocumento:1,
      documentos: this.dataFile,
      isSuccess: true,
      message:''
    }

    console.log(this.pqrsForm);
    console.log(dataSentPqrs);

    if (this.pqrsForm.valid) {

    }



  }

}
