import { Component, Input, OnInit } from '@angular/core';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';
import { DataService } from 'src/app/services/common/data.service';
import { identificacionOrganismo } from 'src/app/core/models/solicitudes';

import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
  FormArray,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Item, Cities } from 'src/app/core/models/general.model';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-identificacion-organimo',
  templateUrl: './identificacion-organimo.component.html',
  styleUrls: ['./identificacion-organimo.component.scss'],
})
export class IdentificacionOrganimoComponent implements OnInit {
  formulariosDinamicos2: any;
  rangeArray(arg0: number): any {
    throw new Error('Method not implemented.');
  }
  @Input()
  idSolicitud!: string;

  formIdentificacionOrganismo1: FormGroup;
  formIdentificacionOrganismo2: FormGroup[] = [];
  formIdentificacionOrganismo3: FormGroup;
  typeDocumentList: Item[] = [];
  cityList: Cities[] = [];

  contadorEMailForm1: number[] = [1];
  contadorTelefonoForm1: number[] = [1];

  commonValidators = [
    Validators.required,
    Validators.minLength(3),
    Validators.maxLength(20),
  ];

  numericValidators = [
    ...this.commonValidators,
    Validators.pattern('^[0-9]*$'),
  ];


  emailValidators = [...this.commonValidators, Validators.email];


  phoneValidators = [
    ...this.commonValidators,
    Validators.minLength(7),
    Validators.maxLength(12),
    Validators.pattern('^[0-9]*$'),
  ];


   extValidators = [
    Validators.minLength(1),
    Validators.maxLength(5),
    Validators.pattern('^[0-9]*$'),
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private route: Router,
    private fb: FormBuilder,
    private ActiveRouter: ActivatedRoute,
    private dataService: DataService
  ) {


    this.formIdentificacionOrganismo1 = this.fb.group({
      razonSocial: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(50),
        ],
      ],
      nit: ['', [...this.numericValidators]],
      ciudad: ['', [Validators.required]],
      campo1: ['', this.commonValidators],
      campo2: ['', this.commonValidators],
      campo3: ['', this.commonValidators],
      campo4: ['', this.commonValidators],
      campo5: ['', Validators.nullValidator],
      campo6: ['', Validators.nullValidator],
      campo7: ['', Validators.nullValidator],
      campo8: ['', Validators.nullValidator],
      direGn: ['', Validators.nullValidator],
      telefono1: [
        '',
        [
          Validators.required,
          Validators.minLength(7),
          Validators.maxLength(12),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      telefono2: ['', Validators.nullValidator],
      telefono3: ['', Validators.nullValidator],
      ext1: [
        '',
        [
          Validators.required,
          Validators.minLength(1),
          Validators.maxLength(5),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      ext2: ['', this.extValidators],
      ext3: ['', this.extValidators],
      email1: ['', this.emailValidators],
      email2: ['', Validators.nullValidator],
      email3: ['', Validators.nullValidator],
      email4: ['', Validators.nullValidator],
    });

    this.agregarNuevoFormulario2();

    this.formIdentificacionOrganismo3 = this.fb.group({
      nombre: ['', Validators.required],
      archivo1: [null, [Validators.required, this.validateFileExtension('pdf')]],
      archivo2: [null, [Validators.required, this.validateFileExtension('pdf')]],
      archivo3: [null, [Validators.required, this.validateFileExtension('pdf')]]

    });
  }

  private validateFileExtension(extension: string) {
    return (control: { value: any; }) => {
      const file = control.value;
      if (file) {
        const fileName = file.name.toLowerCase();
        if (!fileName.endsWith(`.${extension}`)) {
          return { invalidExtension: true };
        }
      }
      return null;
    };
  }

  onFileChange( controlName: string) {
    console.log(controlName);
  }

  contador = 0;

  ngOnInit(): void {
    this.getCities();
  }

  getCities() {
    this.gnralSrv.getTypeCities().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.cityList = data;
      } else {
        // Manejar el caso de respuesta no exitosa aquí
        //console.error('La solicitud no fue exitosa');
      }
    });
  }

  onSubmit() {}

  agregarNuevoFormulario2() {
    if (this.formIdentificacionOrganismo2.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        lab: [
          '',
          [
            Validators.required,
            Validators.minLength(4),
            Validators.maxLength(50),
          ],
        ],
        ciudad: ['', [Validators.required]],
        campo1: ['', this.commonValidators],
        campo2: ['', this.commonValidators],
        campo3: ['', this.commonValidators],
        campo4: ['', this.commonValidators],
        campo5: ['', Validators.nullValidator],
        campo6: ['', Validators.nullValidator],
        campo7: ['', Validators.nullValidator],
        campo8: ['', Validators.nullValidator],
        direGn: ['', Validators.nullValidator],
        telefono1: [
          '',
          [
            Validators.required,
            Validators.minLength(7),
            Validators.maxLength(12),
            Validators.pattern('^[0-9]*$'),
          ],
        ],
        telefono2: ['', Validators.nullValidator],
        telefono3: ['', Validators.nullValidator],
        ext1: [
          '',
          [
            Validators.required,
            Validators.minLength(1),
            Validators.maxLength(5),
            Validators.pattern('^[0-9]*$'),
          ],
        ],
        ext2: ['', this.extValidators],
        ext3: ['', this.extValidators],
        email1: ['', this.emailValidators],
        email2: ['', Validators.nullValidator],
        email3: ['', Validators.nullValidator],
        email4: ['', Validators.nullValidator],
      });

      this.formIdentificacionOrganismo2.push(nuevoFormulario);
    } else {
      alert('Solo se permiten 4 formularios.');
    }
  }

  cancelar() {
    this.formIdentificacionOrganismo1.reset();
  }

  clickSiguienteAtras(event: any) {
    //console.log(event, this.formIdentificacionOrganismo1);
    if (event === 'siguiente') {
      switch (this.contador) {
        case 0:
          console.log('1', this.formIdentificacionOrganismo1);
          if (!this.formIdentificacionOrganismo1.valid) {
            this.contador++;
            break;
          }
          break;

        case 1:
          console.log(this.formIdentificacionOrganismo2);
          this.armarDataForm2();
          if (!this.formIdentificacionOrganismo2[1].valid) {
            this.contador++;
            break;
          }
          break;

        case 2:
          console.log(3, 'ultimo paso');
          console.log(this.formIdentificacionOrganismo3);
         /*  if (this.formIdentificacionOrganismo2[1].valid) {
            this.registersolicitud();
          }
 */
          break;
      }
    }
    if (event === 'atras' && this.contador > 0) {
      this.contador--;
    }

    if (event === 'continuar') {
      const data = 'step1_complete';
      this.dataService.setSharedData(data);
    }
  }

  eje(obj: any) {
    console.log('aaa', obj);
  }

  agregarTelefono() {
    if (this.contadorTelefonoForm1.length < 3) {
      const nuevoIndice = this.contadorTelefonoForm1.length + 1;
      const telControlName = `telefono${nuevoIndice}`;
      const extControlName = `ext${nuevoIndice}`;

      const newTelControl = this.fb.control('', [
        Validators.minLength(7),
        Validators.maxLength(12),
        Validators.pattern('^[0-9]*$'),
      ]);
      const newExtControl = this.fb.control('', [
        Validators.minLength(1),
        Validators.maxLength(5),
        Validators.pattern('^[0-9]*$'),
      ]);

      this.formIdentificacionOrganismo1.addControl(
        telControlName,
        newTelControl
      );
      this.formIdentificacionOrganismo1.addControl(
        extControlName,
        newExtControl
      );
      this.contadorTelefonoForm1.push(nuevoIndice);
    }
  }

  agregarEmail() {
    if (this.contadorEMailForm1.length < 4) {
      const nuevoIndice = this.contadorEMailForm1.length + 1;
      const emailControlName = `email${nuevoIndice}`;

      const newEmailControl = this.fb.control('', [Validators.email]);
      this.formIdentificacionOrganismo1.addControl(
        emailControlName,
        newEmailControl
      );

      this.contadorEMailForm1.push(nuevoIndice);
    }
  }

  eliminarEmail(index: number) {
    const emailControlName = `email${index + 1}`;
    this.formIdentificacionOrganismo1.removeControl(emailControlName);
    this.contadorEMailForm1 = this.contadorEMailForm1.filter(
      (i) => i !== index + 1
    );
  }

  eliminarTelefono(index: number) {
    const formGroup =
      this.contador === 0
        ? this.formIdentificacionOrganismo1
        : this.formIdentificacionOrganismo2[1];

    const telefonosArray = formGroup.get('telefonos') as FormArray;
    telefonosArray.removeAt(index);
  }

  changeForm() {
    const campos = [
      'campo1',
      'campo2',
      'campo3',
      'campo4',
      'campo5',
      'campo6',
      'campo7',
      'campo8',
    ];

    if (this.contador == 0) {
      const direGn = campos
        .map((campo) => this.formIdentificacionOrganismo1.value[campo])
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.formIdentificacionOrganismo1.patchValue({ direGn });
    } else if (this.contador == 1) {
      const direGn = campos
        .map((campo) => this.formIdentificacionOrganismo2[1].value[campo])
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.formIdentificacionOrganismo2[1].patchValue({ direGn });
    }
  }

  sedesArr:any = []
  armarDataForm2(){
    this.sedesArr = this.formIdentificacionOrganismo2.map(
      element =>{

        return {
        laboratorio: element.value.lab,
        direccion: element.value.direGn,
        departamento: 1,
        ciudad: element.value.ciudad,
        telefonos: [
          {numeroTelefono:element.value.telefono1},
          {numeroTelefono:element.value.telefono2},
          {numeroTelefono:element.value.telefono3},
        ],
        emails: [
          {descripcionEmail:this.formIdentificacionOrganismo2[1].value.email1},
          {descripcionEmail:this.formIdentificacionOrganismo2[1].value.email2},
          {descripcionEmail:this.formIdentificacionOrganismo2[1].value.email3},
          {descripcionEmail:this.formIdentificacionOrganismo2[1].value.email4},
        ],
        date: new Date().toDateString(),
        usuarioCreacion: 'OEC',
        }

      }
    );
    console.log(this.sedesArr);
  }

  registersolicitud() {
    let data = {
      paso: 1,
      paso1: {
        idSolicitud: 0,
        tipoSolicitud: 2,
        razonsocial: this.formIdentificacionOrganismo1.value.razonSocial,
        nit: this.formIdentificacionOrganismo1.value.nit,
        direccion: this.formIdentificacionOrganismo1.value.direGn,
        departamento: 1,
        ciudad: this.formIdentificacionOrganismo1.value.ciudad,
        telefonos: [
          {
            numeroTelefono: this.formIdentificacionOrganismo1.value.telefono1,
          },
        ],
        emails: [
          {
            descripcionEmail: this.formIdentificacionOrganismo1.value.email1,
          },
        ],
        date: new Date().toDateString(),
        paso: 0,
        pasoDescipcion: 'ificacionOrganismo',
        updateDate: new Date().toDateString(),
        usuarioCreacion: 'OEC',
      },
      paso2: {
        idSolicitud: 0,
        tipoSolicitud: 2,
        sedes: [
          {
            laboratorio: this.formIdentificacionOrganismo2[1].value.lab,
            direccion: this.formIdentificacionOrganismo2[1].value.direGn,
            departamento: 1,
            ciudad: this.formIdentificacionOrganismo2[1].value.ciudad,
            telefonos: [
              {
                numeroTelefono:
                  this.formIdentificacionOrganismo2[1].value.telefono1,
              },
            ],
            emails: [
              {
                descripcionEmail:
                  this.formIdentificacionOrganismo2[1].value.email1,
              },
            ],
            date: new Date().toDateString(),
            usuarioCreacion: 'OEC',
          },
        ],
        date: new Date().toDateString(),
        paso: 0,
        pasoDescipcion: 'ificacionOrganismo',
      },
      paso3: {
        idSolicitud: 0,
        rut: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        camaraComercio: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        matriculaMercantil: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        date: new Date().toString(),
        paso: 0,
        pasoDescipcion: 'string',
        usuarioCreacion: 'OEC',
      },
    };
console.log('dadadadatatata', data);

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(data)
      .subscribe((data) => {
        console.log(data);

        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      });
  }

  registerpaso1 () {
    let data = {
      paso: 1,
      paso1: {
        idSolicitud: 0,
        tipoSolicitud: 2,
        razonsocial: this.formIdentificacionOrganismo1.value.razonSocial,
        nit: this.formIdentificacionOrganismo1.value.nit,
        direccion: this.formIdentificacionOrganismo1.value.direGn,
        departamento: 1,
        ciudad: this.formIdentificacionOrganismo1.value.ciudad,
        telefonos: [
          {
            numeroTelefono: this.formIdentificacionOrganismo1.value.telefono1,
          },
        ],
        emails: [
          {
            descripcionEmail: this.formIdentificacionOrganismo1.value.email1,
          },
        ],
        date: new Date().toDateString(),
        paso: 0,
        pasoDescipcion: 'ificacionOrganismo',
        updateDate: new Date().toDateString(),
        usuarioCreacion: 'OEC',
      },
      paso2: {},
      paso3: {},
    };

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(data)
      .subscribe((data) => {
        console.log(data);

        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      });

  }

  registerpaso2() {
    let data = {
      paso: 1,
      paso1: null,
      paso2: {
        idSolicitud: 0,
        tipoSolicitud: 2,
        sedes: this.sedesArr,
        date: new Date().toDateString(),
        paso: 0,
        pasoDescipcion: 'ificacionOrganismo',
      },
      paso3:null,
    };
console.log('dadadadatatata', data);

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(data)
      .subscribe((data) => {
        console.log(data);

        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      });

  }

  registerPaso3(){

    let data = {
      paso: 1,
      paso1: {},
      paso2: {},
      paso3: {
        idSolicitud: 0,
        rut: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        camaraComercio: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        matriculaMercantil: {
          name: 'string',
          base64: 'string',
          tipoArchivo: 'string',
        },
        date: new Date().toString(),
        paso: 0,
        pasoDescipcion: 'string',
        usuarioCreacion: 'OEC',
      },
    };
console.log('dadadadatatata', data);

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(data)
      .subscribe((data) => {
        console.log(data);

        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      });

  }
}
