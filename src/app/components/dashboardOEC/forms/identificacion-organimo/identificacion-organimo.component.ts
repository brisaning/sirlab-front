import { Component, Input, OnInit } from '@angular/core';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';
import { DataService } from 'src/app/services/common/data.service';
import { tipoOrganiListResult } from 'src/app/core/models/solicitudes';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
  FormArray,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Item, Cities, Actividades } from 'src/app/core/models/general.model';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { authsState } from 'src/app/state/auth/auth.state';
import { Store } from '@ngxs/store';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';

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
  idSolicitud: string = '0';

  @Input()
  tipoSolicitud!: number;

  contador = 0;

  formIdentificacionOrganismo1: FormGroup;
  formIdentificacionOrganismo2: FormGroup[] = [];
  typeDocumentList: Item[] = [];
  cityList: Cities[] = [];
  deptoList: Cities[] = [];

  cityList1: Cities[] = [];
  cityList2: Cities[] = [];
  cityList3: Cities[] = [];
  cityList4: Cities[] = [];

  cityLists = [this.cityList, this.cityList1, this.cityList2, this.cityList3, this.cityList4];


  contadorEMailForm1: number[] = [1];
  contadorTelefonoForm1: number[] = [1];
  contadorActividad: number[] = [1];

  rutFile = '';
  camaraComercioFile = '';
  certificadoMatriculaFile = '';

  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  IdUsuario = '';

  componentDireccion = [
    {
      comp: 'Calle'
    },
    {
      comp: 'Carrera'
    },
    {
      comp: 'Autopista'
    },
    {
      comp: 'Avenida'
    },
    {
      comp: 'Diagonal'
    },
    {
      comp: 'Transversal'
    },
  ]

  tipoOrganiList: tipoOrganiListResult[] = [];
  typeActividad: Actividades[] = [];

  commonValidators = [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(50),
  ];

  numericValidators = [
    ...this.commonValidators,
    Validators.pattern('^[0-9]*$'),
  ];

  emailValidators = [Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)];

  phoneValidators = [
    ...this.commonValidators,
    Validators.minLength(7),
    Validators.maxLength(10),
    Validators.pattern('^[0-9]*$'),
  ];

  extValidators = [
    Validators.minLength(1),
    Validators.maxLength(5),
    Validators.pattern('^[0-9]*$'),
  ];


  origen: any;


  dataInitForm2 = {
    laboratorio: '',
    ciudad: '',
    departamento: '',
    direccion: '',
    telefono: '',
    email: '',
  }

  constructor(
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private store: Store,
    private fb: FormBuilder,
    private snackbarService: SnackbarService,
    private dataService: DataService,
    private parametersService: ParametersService,
    private route: Router,
    private routeActive: ActivatedRoute
  ) {
    this.formIdentificacionOrganismo1 = this.fb.group({
      razonSocial: [
        '',
        [
          Validators.required,
          Validators.minLength(4),
          Validators.maxLength(80)
        ],
      ],
      nit: [
        '',
        [
          ...this.numericValidators,
          Validators.minLength(10),
          Validators.maxLength(10),
        ],
      ],
      ciudad: ['', [Validators.required]],
      depto: ['', [Validators.required]],
      campo1: ['', this.commonValidators],
      campo2: ['', this.commonValidators],
      campo3: ['', this.commonValidators],
      campo4: ['', this.commonValidators],
      campo5: ['', Validators.maxLength(30)],
      campo6: ['', Validators.maxLength(30)],
      campo7: ['', Validators.maxLength(30)],
      campo8: ['', Validators.maxLength(30)],
      direGn: ['', Validators.required],
      telefono1: [
        '',
        [
          Validators.required,
          Validators.minLength(7),
          Validators.maxLength(10),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      telefono2: ['', Validators.nullValidator],
      telefono3: ['', Validators.nullValidator],
      ext1: [
        '',
        [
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
      autorizoEmail: [true, [Validators.requiredTrue]]
    });
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit(): void {
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.tipoSolicitud = this.solicitudesSrv.getTipoSolicitud();
    console.log(this.idSolicitud, this.tipoSolicitud);
    if (this.tipoSolicitud == 2) {
      this.formIdentificacionOrganismo1.addControl('typoOrganizacion', this.fb.control('', Validators.required));
      this.formIdentificacionOrganismo1.addControl('actividad1', this.fb.control('', Validators.required));
      this.formIdentificacionOrganismo1.addControl('actividad2', this.fb.control('', Validators.nullValidator));
      this.formIdentificacionOrganismo1.addControl('actividad3', this.fb.control('', Validators.nullValidator));
      this.getAllActividadbyTipo(2);
      this.getOrganismoTipo();
    }

    this.obtenerOrganizacion();
    this.getDataOrganizacion();
    this.getDepto();
    this.getUserData();
  }

  obtenerOrganizacion() {
    const idOec = this.isAuthenticated.result.oec?.idOrganizacion;

    if (!idOec) return;

    this.solicitudesSrv
      .ObtenerOrganizacionPaso1(idOec)
      .subscribe(async (data: any) => {
        if (data !== undefined && data.isSuccess) {
          this.formIdentificacionOrganismo1.patchValue(data.result.paso1);
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });
  }

  getDataOrganizacion() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(1, isSol, this.tipoSolicitud)
      .subscribe(async (data: any) => {
        if (data !== undefined) {
          if (data.isSuccess) {


          }
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });

    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(2, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        const labs: any[] = data.result.sedes;

        if (labs == null || labs.length === 0) return;

        if (labs.length > 0) {
          for (let i = 0; i < labs.length; i++) {
            const data = labs[i];
            if (i < 4) {
              this.agregarNuevoFormulario2(data, i + 1);
            }
          }
        } else if (labs.length == 0 && this.formIdentificacionOrganismo2.length == 0) {
          this.agregarNuevoFormulario2(this.dataInitForm2, 5);
        }
      });

    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(3, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        this.rutFile = data.result.rut?.name;
        this.camaraComercioFile = data.result.camaraComercio?.name;
        this.certificadoMatriculaFile = data.result.matriculaMercantil?.name;
      });
  }

  async getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(1, isSol, this.tipoSolicitud)
      .subscribe(async (data: any) => {
        if (data !== undefined) {
          if (data.isSuccess) {
            await this.getCities(data.result.departamento, 0, data.result.ciudad, 'consul');
            this.formIdentificacionOrganismo1.patchValue({
              razonSocial: data.result.razonsocial.trim(),
              nit: data.result.nit.trim(),
              depto: data.result.departamento,
              ciudad: data.result.ciudad,
              direGn: data.result.direccion.trim(),
              campo1: data.result.direccionParte1.trim(),
              campo2: data.result.direccionParte2.trim(),
              campo3: data.result.direccionParte3.trim(),
              campo4: data.result.direccionParte4.trim(),
              campo5: data.result.direccionParte5?.trim(),
              campo6: data.result.direccionParte6?.trim(),
              campo7: data.result.direccionParte7?.trim(),
              campo8: data.result.direccionParte8?.trim(),
              telefono1: data.result.telefonos[0].numeroTelefono.trim(),
              telefono2: data.result.telefonos[1].numeroTelefono.trim(),
              telefono3: data.result.telefonos[2].numeroTelefono.trim(),
              ext1: data.result.telefonos[0].ext,
              ext2: data.result.telefonos[1].ext,
              ext3: data.result.telefonos[2].ext,
              email1: data.result.emails[0].descripcionEmail.trim(),
              email2: data.result.emails[1].descripcionEmail.trim(),
              email3: data.result.emails[2].descripcionEmail.trim(),
              email4: data.result.emails[3].descripcionEmail.trim(),
            });

            if (this.tipoSolicitud == 2) {
              this.formIdentificacionOrganismo1.patchValue({
                typoOrganizacion: data.result.tipoOrganizacion,
                actividad1: data.result.tipoOrganizacion,
                actividad2: data.result.tipoOrganizacion,
                actividad3: data.result.tipoOrganizacion
              });
            }

          }
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });

    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(2, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        const labs: any[] = data.result.sedes;

        if (labs == null || labs.length === 0) return;

        if (labs.length > 0) {
          for (let i = 0; i < labs.length; i++) {
            const data = labs[i];
            if (i < 4) {
              this.agregarNuevoFormulario2(data, i + 1);
            }
          }
        } else if (labs.length == 0 && this.formIdentificacionOrganismo2.length == 0) {
          this.agregarNuevoFormulario2(this.dataInitForm2, 5);
        }
      });

    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(3, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        this.rutFile = data.result.rut?.name;
        this.camaraComercioFile = data.result.camaraComercio?.name;
        this.certificadoMatriculaFile = data.result.matriculaMercantil?.name;
      });
  }

  eliminarFormulario2(index: number) {
    if (this.formIdentificacionOrganismo2.length > 1) {
      this.formIdentificacionOrganismo2.splice(index, 1);
    }
  }

  getcitySelect(idCity: number, list: number) {
    if (list == 0) {
      this.formIdentificacionOrganismo1.patchValue({
        ciudad: idCity,
      });
    } else if (list == 1) {
      let posic = list - 1;
      this.formIdentificacionOrganismo2[posic].patchValue({
        ciudad: idCity,
      });
    }
  }

  async getCities(element: any, list: number, ciudadSelect = 0, ori = 'form') {
    let id = ori == 'consul' ? element : element.value;
    return new Promise<void>((resolve, reject) => {
      this.gnralSrv.getCiudadByDeptoId(id).subscribe((data) => {
        if (data !== undefined) {
          // Asegúrate de que cityLists tiene el tamaño suficiente
          while (this.cityLists.length <= list) {
            this.cityLists.push([]);
          }

          this.cityLists[list] = data;
          if (id !== 0) {
            this.getcitySelect(ciudadSelect, list);
          }
          resolve();
        } else {
          reject("La solicitud no fue exitosa");
        }
      });
    });
  }


  changeAct(element: any) {
    this.solicitudesSrv.setTipotipoOrganismo(element.value);
  }

  getDepto() {
    this.gnralSrv.getAllDepartamento().subscribe((data) => {
      if (data !== undefined) {
        this.deptoList = data;
        if (this.idSolicitud !== '0') {
          this.getDataSolicitud();
        } else {
          this.formIdentificacionOrganismo1.reset();
          if (this.formIdentificacionOrganismo2.length > 0) {
            this.formIdentificacionOrganismo2[0].reset();
          }
          this.solicitudesSrv.setStepFinish(1);
        }
      } else { }
    });
  }

  getOrganismoTipo() {
    this.gnralSrv.GetAllTipoOrganizaciones().subscribe((data) => {
      if (data !== undefined) {
        this.tipoOrganiList = data;
      } else { }
    });
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  getAllActividad() {
    this.parametersService.getAllActividad().subscribe((data) => {
      if (data) {
        this.typeActividad = data;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });

  }


  getAllActividadbyTipo(tipo: number) {
    this.parametersService.getAllActividadbyTipo(tipo).subscribe((data) => {
      if (data) {
        this.typeActividad = data;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });

  }
  onSubmit() { }

  async agregarNuevoFormulario2(datos: any = '', posci: number) {
    if (this.formIdentificacionOrganismo2.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        lab: [
          datos.laboratorio || '',
          [
            Validators.required,
            Validators.minLength(4),
            Validators.maxLength(50),
          ],
        ],
        ciudad: [datos.ciudad || '', [Validators.required]],
        depto: [datos.departamento || '', [Validators.required]],
        campo1: [datos?.direccionParte1?.trim() || '', this.commonValidators],
        campo2: [datos?.direccionParte2?.trim() || '', this.commonValidators],
        campo3: [datos?.direccionParte3?.trim() || '', this.commonValidators],
        campo4: [datos?.direccionParte4?.trim() || '', this.commonValidators],
        campo5: [datos?.direccionParte5?.trim() || '', Validators.nullValidator],
        campo6: [datos?.direccionParte6?.trim() || '', Validators.nullValidator],
        campo7: [datos?.direccionParte7?.trim() || '', Validators.nullValidator],
        campo8: [datos?.direccionParte8?.trim() || '', Validators.nullValidator],
        direGn: [datos.direccion || '', Validators.nullValidator],
        telefono1: [datos.telefono ||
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
            Validators.minLength(1),
            Validators.maxLength(5),
            Validators.pattern('^[0-9]*$'),
          ],
        ],
        ext2: ['', this.extValidators],
        ext3: ['', this.extValidators],
        email1: [datos.email || '', this.emailValidators],
        email2: ['', Validators.nullValidator],
        email3: ['', Validators.nullValidator],
        email4: ['', Validators.nullValidator],
        autorizoEmail: [true, [Validators.requiredTrue]]
      });

      this.formIdentificacionOrganismo2.push(nuevoFormulario);

      await this.getCities(datos.departamento, posci, datos.ciudad, 'consul');
    } else {
      this.snackbarService.open('Solo puede agregar máximo 4 formularios', 'Info', 'info');
    }
  }

  cancelar() {
    this.formIdentificacionOrganismo1.reset();
  }

  clickSiguienteAtras(event: any, origen = 'botonesInferiores') {
    if (event === 'siguiente') {
      switch (this.contador) {
        case 0:

          if (this.origen == 'verSolicitud') {
            this.contador++
          }
          if (this.formIdentificacionOrganismo1.valid) {
            this.registerpaso1(origen);
            break;
          } else {
            this.snackbarService.open('Por favor válida que el formulario esté correctamente diligenciado.', 'Error', 'error');
          }
          break;

        case 1:
          if (this.origen == 'verSolicitud') {
            this.contador++
          } else {
            if (!this.formIdentificacionOrganismo2[0].valid) {
              this.snackbarService.open('No se guardarán los cambios de formularios no diligenciados correctamente.', 'Advertencia', 'warning');
              this.contador++
            } else {
              this.armarDataForm2();
            }
          }


          break;

        case 2:
          if (this.rutFile != '' && this.camaraComercioFile != '') {
            this.registerPaso3();
          }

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

  agregarActividad() {
    if (this.contadorActividad.length < 6) {
      const nuevoIndice = this.contadorActividad.length + 1;
      const actividadControlName = `actividad${nuevoIndice}`;

      const newActividadControl = this.fb.control('', [Validators.nullValidator]);
      this.formIdentificacionOrganismo1.addControl(
        actividadControlName,
        newActividadControl
      );

      this.contadorActividad.push(nuevoIndice);
    }
  }

  eliminarActividad(index: number) {
    const actividadControlName = `email${index + 1}`;
    this.formIdentificacionOrganismo1.removeControl(actividadControlName);
    this.contadorActividad = this.contadorActividad.filter(
      (i) => i !== index + 1
    );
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

  changeForm(position = 0) {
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
        .map(
          (campo) => this.formIdentificacionOrganismo2[position].value[campo]
        )
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.formIdentificacionOrganismo2[position].patchValue({ direGn });
    }
  }

  sedesArr: any = [];
  armarDataForm2() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    this.sedesArr = this.formIdentificacionOrganismo2.map((element: any) => {

      return {
        laboratorio: element.value.lab,
        direccion: element.value.direGn,
        departamento: element.value.depto,
        ciudad: element.value.ciudad,
        telefono: element.value.telefono1,
        email: element.value.email1,
        date: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
        direccionParte1: element.value.campo1,
        direccionParte2: element.value.campo2,
        direccionParte3: element.value.campo3,
        direccionParte4: element.value.campo4,
        direccionParte5: element.value.campo5,
        direccionParte6: element.value.campo6,
        direccionParte7: element.value.campo7,
        direccionParte8: element.value.campo8
      };


    });
    this.registerpaso2();

  }

  /*  } else {
          this.snackbarService.open('Uno ó más formularios no está(n) diligenciado(s) correctamente y no será(n) guardado(s).','Advertencia','warning');
        } */

  registerpaso1(origen: string) {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    let dataEnv = {
      paso1: {
        idSolicitud: this.idSolicitud,
        tipoSolicitud: this.tipoSolicitud.toString(),
        razonsocial: this.formIdentificacionOrganismo1.value.razonSocial,
        nit: this.formIdentificacionOrganismo1.value.nit,
        direccionParte1: this.formIdentificacionOrganismo1.value.campo1.trim(),
        direccionParte2: this.formIdentificacionOrganismo1.value.campo2.trim(),
        direccionParte3: this.formIdentificacionOrganismo1.value.campo3.trim(),
        direccionParte4: this.formIdentificacionOrganismo1.value.campo4.trim(),
        direccionParte5: this.formIdentificacionOrganismo1.value.campo5?.trim(),
        direccionParte6: this.formIdentificacionOrganismo1.value.campo6?.trim(),
        direccionParte7: this.formIdentificacionOrganismo1.value.campo7?.trim(),
        direccionParte8: this.formIdentificacionOrganismo1.value.campo8?.trim(),
        direccion: this.formIdentificacionOrganismo1.value.direGn,
        departamento: this.formIdentificacionOrganismo1.value.depto,
        ciudad: this.formIdentificacionOrganismo1.value.ciudad,
        telefonos: [
          { numeroTelefono: this.formIdentificacionOrganismo1.value.telefono1, ext: this.formIdentificacionOrganismo1.value.ext1 },
          { numeroTelefono: this.formIdentificacionOrganismo1.value.telefono2, ext: this.formIdentificacionOrganismo1.value.ext2 },
          { numeroTelefono: this.formIdentificacionOrganismo1.value.telefono3, ext: this.formIdentificacionOrganismo1.value.ext3 },
        ],
        emails: [
          { descripcionEmail: this.formIdentificacionOrganismo1.value.email1 },
          { descripcionEmail: this.formIdentificacionOrganismo1.value.email2 },
          { descripcionEmail: this.formIdentificacionOrganismo1.value.email3 },
          { descripcionEmail: this.formIdentificacionOrganismo1.value.email4 },
        ],
        TipoOrganizacion: this.formIdentificacionOrganismo1.value.typoOrganizacion,
        actividades: [
          { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad1 },
          { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad1 !== this.formIdentificacionOrganismo1.value.actividad2 ? this.formIdentificacionOrganismo1.value.actividad2 : '' },
          { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad2 !== this.formIdentificacionOrganismo1.value.actividad3 ? this.formIdentificacionOrganismo1.value.actividad3 : '' }
        ],
        date: fechaFormateada,
        paso: 1,
        pasoDescipcion: 'identificacionOrganismo',
        updateDate: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
      },
      paso2: null,
      paso3: null,
    };

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(dataEnv)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('La solicitud ha sido creada exitosamente, puede continuar diligenciando el registro. ', 'Correcto', 'success');
          this.idSolicitud = data.result.idSolicitudAutorizacion;
          this.solicitudesSrv.setIdSolicitud(parseInt(this.idSolicitud));
          if (origen == 'botonesInferiores') {
            this.contador++;

            if (dataEnv.paso1.idSolicitud == '0') {
              let tipo = this.tipoSolicitud == 1 ? 'acreditacion' : 'autorizacion';
              this.route.navigate([`/dashboardOEC/${tipo}/editarSolicitud/${this.idSolicitud}`]);
              this.agregarNuevoFormulario2(this.dataInitForm2, 5);
            }
          }
        } else {
          this.snackbarService.open(data.messages, 'Error', 'error');
        }
      });
  }

  registerpaso2() {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    let data = {
      paso1: null,
      paso2: {
        idSolicitud: this.idSolicitud,
        tipoSolicitud: this.tipoSolicitud.toString(),
        sedes: this.sedesArr,
        date: fechaFormateada,
        paso: 0,
        pasoDescipcion: 'identificacionOrganismo',
      },
      paso3: null,
    };

    this.solicitudesSrv
      .InsertIdentificacionOrganismoSolicitud(data)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Proceso realizado exitosamente', 'Correcto', 'success');
          this.contador++;
        } else {
          this.snackbarService.open(data.messages, 'Error', 'error');
        }
      });

  }

  registerPaso3(origen = 'guardar') {
    if (this.rutFile && this.camaraComercioFile) {
      const fechaActual = new Date();
      const fechaFormateada = fechaActual.toISOString();
      let data = {
        paso1: null,
        paso2: null,
        paso3: {
          idSolicitud: this.idSolicitud,
          TipoSolicitud: this.tipoSolicitud.toString(),
          rut: {
            name: 'rut.pdf',
            base64: this.rutFile,
          },
          CamaraComercio: {
            name: 'CamaraComercio.pdf',
            base64: this.camaraComercioFile,
            tipoArchivo: 'pdf',
          },
          MatriculaMercantil: {
            name: 'MatriculaMercantil.pdf',
            base64: this.certificadoMatriculaFile,
            tipoArchivo: 'pdf',
          },
          date: fechaFormateada,
          paso: 3,
          pasoDescipcion: 'identificacionOrganismo',
          usuarioCreacion: this.IdUsuario.toString(),
        },
      };

      this.solicitudesSrv
        .InsertIdentificacionOrganismoSolicitud(data)
        .subscribe((data: any) => {
          if (data.isSuccess) {
            this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
            if (origen == 'siguiente') {
              this.solicitudesSrv.setCurrentStep(2);
            }
          } else {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        });
    } else {
      this.snackbarService.open('Debes subir los archivos de RUT Y Cámara de comercio', 'Error', 'error');
    }
  }

  handleFileChange(base64File: string, namefile = '') {
    if (base64File == 'archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File = '';
    } else {
      if (namefile == 'rut') {
        this.rutFile = base64File;
      } else if (namefile == 'camara') {
        this.camaraComercioFile = base64File;
      }
      if (namefile == 'certificado') {
        this.certificadoMatriculaFile = base64File;
      }
    }
    /*
    if (this.rutFile != '' && this.camaraComercioFile != '') {
      this.solicitudesSrv.setFormValidity(true);
      this.solicitudesSrv.setbtnFInalPaso1(true);
    } */
  }

  atras() {
    this.contador = 1;
  }

  siguiente() {
    this.registerPaso3('siguiente');
  }
}
