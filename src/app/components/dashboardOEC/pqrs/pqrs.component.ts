import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { Item, cargeFile } from 'src/app/core/models/general.model';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { authsState } from 'src/app/state/auth/auth.state';
import { Store } from '@ngxs/store';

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
  typeQueja:Item[]=[];
  idOrganizacion : number = 0;

  isAuthenticated = this.store.selectSnapshot(authsState);

  constructor(
  private fb: FormBuilder,
  public gnrSrv : GeneralhttpService,
  private store: Store,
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
   console.log(this.isAuthenticated);
   this.pqrsForm.patchValue({
    email: this.isAuthenticated.result.correoElectronico,
    name: this.isAuthenticated.result.nombres + ' ' + this.isAuthenticated.result.apellidos,
    //organizacionOec: this.isAuthenticated.result.oec.idOrganizacion
    organizacionOec: this.isAuthenticated.result.oec.razonSocial
  });
  this.idOrganizacion= this.isAuthenticated.result.oec.idOrganizacion;

  }

  getTipoQuejas(){
    this.gnrSrv.getAllTipoQuejas().subscribe(data=>{
      if (data) {
        console.log(data);
        this.typeQueja = data.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.idTipoQuejas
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

        // Convertir ArrayBuffer a base64 sin el encabezado
        const base64Result = this.arrayBufferToBase64(e.target.result);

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

      reader.readAsArrayBuffer(file);
    });
  }

  arrayBufferToBase64(buffer: ArrayBuffer): string {
    const binary = new Uint8Array(buffer);
    let result = '';

    for (let i = 0; i < binary.length; i++) {
      result += String.fromCharCode(binary[i]);
    }

    return btoa(result);
  }



  onSubmit(){
    let dataSentPqrs = {
      idQuejas: 0,
      idTipoQueja: this.pqrsForm.value.type,
      idOrganizacion: this.idOrganizacion,
      descripcion: this.pqrsForm.value.descripcion,
      caminoDocumento:'',
      documentos: this.dataFile,
      isSuccess: true,
      message:''
    }

    console.log(this.pqrsForm);
    console.log(dataSentPqrs);

    if (this.pqrsForm.valid) {
      this.gnrSrv.InsertQuejas(dataSentPqrs).subscribe(
        (data:any)=>{
          if (data.isSuccess) {
            alert('registro guardado correctamente');
          } else {
            alert('ha ocurrido un error, por favor intente mas tarde. ');
          }
        }
      )
    }



  }

}
