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

  
  organizacionForm!: FormGroup;
  organizacion: any;
  ciudades: Cities[] = [];
  maxTelefonos = 3;
  maxEmails = 3;
  maxSedes = 4;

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
    
  }

  ngOnInit(): void {
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.tipoSolicitud = this.solicitudesSrv.getTipoSolicitud();
    this.initOrganizacionForm();

    if (this.tipoSolicitud == 2) {
      this.getAllActividadbyTipo(2);
      this.getOrganismoTipo();
    }

    this.obtenerOrganizacion();
    this.getDataOrganizacion();
    this.getDepto();
    this.getUserData();
  }

  initOrganizacionForm(): void {
    this.organizacionForm = this.fb.group({
      razonSocial: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(80)]],
      nit: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      idCiudad: ['', [Validators.required]],
      nombreCiudad: [''],
      idDepto: ['', [Validators.required]],
      nombreDepto: [''],
      direccionAtr1: ['', this.commonValidators],
      direccionAtr2: ['', this.commonValidators],
      direccionAtr3: ['', this.commonValidators],
      direccionAtr4: ['', this.commonValidators],
      direccionAtr5: ['', Validators.maxLength(30)],
      direccionAtr6: ['', Validators.maxLength(30)],
      direccionAtr7: ['', Validators.maxLength(30)],
      direccionAtr8: ['', Validators.maxLength(30)],
      direccion: ['', Validators.required],
      autorizoEmail: [true, [Validators.requiredTrue]],
      telefonos: this.fb.array([]),
      emails: this.fb.array([]),
      soportes: this.fb.array([])
    });

    // Inicializar con al menos un elemento en cada array
    this.agregarTelefono();
    this.agregarEmail();
  }

  //#region TELEFONOS
  get telefonos(): FormArray {
    return this.organizacionForm.get('telefonos') as FormArray;
  }

  crearTelefonoFormGroup(): FormGroup {
    return this.fb.group({
      numeroTelefono: ['', [
        Validators.required,
        Validators.minLength(7),
        Validators.maxLength(10)
      ]],
      ext: ['']
    });
  }

  agregarTelefonoSede(): void {
    if (this.telefonos.length < this.maxTelefonos) {
      this.telefonos.push(this.crearTelefonoFormGroup());
    }
  }

  eliminarTelefonoSede(index: number): void {
    this.telefonos.removeAt(index);
  }
  //#endregion

  //#region EMAILS
  get emails(): FormArray {
    return this.organizacionForm.get('emails') as FormArray;
  }

  crearEmailFormControl() {
    return this.fb.control('', [Validators.required, Validators.email]);
  }

  agregarEmailSede(): void {
    if (this.emails.length < this.maxEmails) {
      this.emails.push(this.crearEmailFormControl());
    }
  }

  eliminarEmailSede(index: number): void {
    this.emails.removeAt(index);
  }
  //#endregion

  obtenerOrganizacion() {
    const userId = this.isAuthenticated.result?.idUser;

    if (!userId) return;

    this.solicitudesSrv.ObtenerOrganizacion(userId).subscribe((response) => {
      this.organizacion = response.result;
      console.log(this.organizacion);
      this.fillOrganizacionForm(this.organizacion);
    });
  }

  fillOrganizacionForm(data: any): void {
    this.initOrganizacionForm();

    this.organizacionForm.patchValue({
      razonSocial: data.razonSocial,
      nit: data.nit,
      idCiudad: data.idCiudad,
      nombreCiudad: data.nombreCiudad,
      idDepto: data.idDepto,
      nombreDepto: data.nombreDepto,
      direccion: data.direccion,
      direccionAtr1: data.direccionAtr1,
      direccionAtr2: data.direccionAtr2,
      direccionAtr3: data.direccionAtr3,
      direccionAtr4: data.direccionAtr4,
      direccionAtr5: data.direccionAtr5,
      direccionAtr6: data.direccionAtr6,
      direccionAtr7: data.direccionAtr7,
      direccionAtr8: data.direccionAtr8,
      direccionAtr9: data.direccionAtr9,
      autorizoEmail: true,
    });

    this.cargarCiudadOrganizacion();

    this.telefonos.clear();
    if (data.telefonos && data.telefonos.length > 0) {
      data.telefonos.forEach((telefono: { numeroTelefono: any; ext: any; }, index: number) => {
        if (index < this.maxTelefonos) {
          this.telefonos.push(this.fb.group({
            numeroTelefono: [telefono.numeroTelefono, [Validators.required, Validators.pattern(/^\d+$/)]],
            ext: [telefono.ext]
          }));
        }
      });
    } else {
      this.agregarTelefono();
    }

    this.emails.clear();
    if (data.emails && data.emails.length > 0) {
      data.emails.forEach((email: any, index: number) => {
        if (index < this.maxEmails) {
          this.emails.push(this.fb.control(email, [Validators.required, Validators.email]));
        }
      });
    } else {
      this.agregarEmail();
    }

    if (data.sedes.length > 0) {
      data.sedes.forEach((sede: any, indice: number) => {
        this.addSedeForm(sede, (indice + 1));
      });
    } else {
      this.addSedeForm(this.dataInitForm2, 5);
    }
  }

  cargarCiudadOrganizacion() {
    const idDepto = Number(this.organizacionForm.get('idDepto')?.value);
    const idCiudad = Number(this.organizacionForm.get('idCiudad')?.value);

    if (isNaN(idDepto)) return;

    this.gnralSrv.getCiudadByDeptoId(idDepto).subscribe((data) => {
      if (data !== undefined) {
        this.ciudades = data;
        const existe = this.ciudades.some(c => c.idCiudad === idCiudad);

        if (existe) {
          this.organizacionForm.patchValue({ idCiudad: idCiudad });
        } else {
          this.organizacionForm.patchValue({ idCiudad: '' });
        }
      }
    });
  }

  getDataOrganizacion() {
    let isSol = parseInt(this.idSolicitud);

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
    if (list == 1) {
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
          //this.formIdentificacionOrganismo1.reset();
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

  async addSedeForm(datos: any = '', posci: number) {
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
        ciudad: [datos.idCiudad || '', [Validators.required]],
        depto: [datos.idDepto || '', [Validators.required]],
        campo1: [datos?.direccionAtr1?.trim() || '', this.commonValidators],
        campo2: [datos?.direccionAtr2?.trim() || '', this.commonValidators],
        campo3: [datos?.direccionAtr3?.trim() || '', this.commonValidators],
        campo4: [datos?.direccionAtr4?.trim() || '', this.commonValidators],
        campo5: [datos?.direccionAtr5?.trim() || '', Validators.nullValidator],
        campo6: [datos?.direccionAtr6?.trim() || '', Validators.nullValidator],
        campo7: [datos?.direccionAtr7?.trim() || '', Validators.nullValidator],
        campo8: [datos?.direccionAtr8?.trim() || '', Validators.nullValidator],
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

      await this.getCities(datos.idDepto, posci, datos.idCiudad, 'consul');
    } else {
      this.snackbarService.open('Solo puede agregar máximo 4 formularios', 'Info', 'info');
    }
  }

  cancelar() {
    this.organizacionForm.reset();
  }

  clickSiguienteAtras(event: any, origen = 'botonesInferiores') {
    if (event === 'siguiente') {
      switch (this.contador) {
        case 0:

          // if (this.origen == 'verSolicitud') {
          //   this.contador++
          // }

          if (this.organizacionForm.invalid) {
            this.snackbarService.open('Por favor válida que el formulario esté correctamente diligenciado.', 'Error', 'error');
            return;
          }

          this.contador++;

          if (this.organizacionForm.dirty) {
            this.registerpaso1(origen);
            break;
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

      // this.formIdentificacionOrganismo1.addControl(
      //   telControlName,
      //   newTelControl
      // );
      // this.formIdentificacionOrganismo1.addControl(
      //   extControlName,
      //   newExtControl
      // );
      this.contadorTelefonoForm1.push(nuevoIndice);
    }
  }

  agregarEmail() {
    if (this.contadorEMailForm1.length < 4) {
      const nuevoIndice = this.contadorEMailForm1.length + 1;
      const emailControlName = `email${nuevoIndice}`;

      const newEmailControl = this.fb.control('', [Validators.email]);
      // this.formIdentificacionOrganismo1.addControl(
      //   emailControlName,
      //   newEmailControl
      // );

      this.contadorEMailForm1.push(nuevoIndice);
    }
  }

  agregarActividad() {
    if (this.contadorActividad.length < 6) {
      const nuevoIndice = this.contadorActividad.length + 1;
      const actividadControlName = `actividad${nuevoIndice}`;

      const newActividadControl = this.fb.control('', [Validators.nullValidator]);
      // this.formIdentificacionOrganismo1.addControl(
      //   actividadControlName,
      //   newActividadControl
      // );

      this.contadorActividad.push(nuevoIndice);
    }
  }

  eliminarActividad(index: number) {
    const actividadControlName = `email${index + 1}`;
    //this.formIdentificacionOrganismo1.removeControl(actividadControlName);
    this.contadorActividad = this.contadorActividad.filter(
      (i) => i !== index + 1
    );
  }

  eliminarEmail(index: number) {
    const emailControlName = `email${index + 1}`;
    //this.formIdentificacionOrganismo1.removeControl(emailControlName);
    this.contadorEMailForm1 = this.contadorEMailForm1.filter(
      (i) => i !== index + 1
    );
  }

  eliminarTelefono(index: number) {
    const formGroup =
      this.contador === 0
        ? this.organizacionForm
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
        .map((campo) => this.organizacionForm.value[campo])
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.organizacionForm.patchValue({ direGn });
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

  registerpaso1(origen: string) {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    const organizacion = this.organizacionForm.value;
    const emails = organizacion.emails.map((email: string) => ({ descripcionEmail: email }));
    
    let dataEnv = {
      paso1: {
        idSolicitud: this.idSolicitud,
        tipoSolicitud: this.tipoSolicitud.toString(),
        razonsocial: organizacion.razonSocial,
        nit: organizacion.nit,
        direccionParte1: organizacion.direccionAtr1.trim(),
        direccionParte2: organizacion.direccionAtr2.trim(),
        direccionParte3: organizacion.direccionAtr3.trim(),
        direccionParte4: organizacion.direccionAtr4.trim(),
        direccionParte5: organizacion.direccionAtr5?.trim(),
        direccionParte6: organizacion.direccionAtr6?.trim(),
        direccionParte7: organizacion.direccionAtr7?.trim(),
        direccionParte8: organizacion.direccionAtr8?.trim(),
        direccion: organizacion.direccion,
        departamento: organizacion.idDepto,
        ciudad: organizacion.idCiudad,
        telefonos: organizacion.telefonos,
        emails: emails,
        TipoOrganizacion: this.organizacionForm.value.tipoOrganizacion ?? 0,
        actividades: [],
        // actividades: [
        //   { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad1 },
        //   { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad1 !== this.formIdentificacionOrganismo1.value.actividad2 ? this.formIdentificacionOrganismo1.value.actividad2 : '' },
        //   { descripcionctividad: this.formIdentificacionOrganismo1.value.actividad2 !== this.formIdentificacionOrganismo1.value.actividad3 ? this.formIdentificacionOrganismo1.value.actividad3 : '' }
        // ],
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
              this.addSedeForm(this.dataInitForm2, 5);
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
