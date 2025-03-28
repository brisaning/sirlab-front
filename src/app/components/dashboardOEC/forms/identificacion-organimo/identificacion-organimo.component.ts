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
import { catchError, forkJoin } from 'rxjs';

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
    idSede: 0,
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
  maxActividades = 4;

  constructor(
    private solicitudService: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private store: Store,
    private fb: FormBuilder,
    private snackbarService: SnackbarService,
    private dataService: DataService,
    private parametersService: ParametersService,
    private route: Router,
    private routeActive: ActivatedRoute
  ) {
    if (sessionStorage.getItem('origen') !== null) {
      this.origen = sessionStorage.getItem('origen');
    } else {
      this.origen = 'verSolicitud';
    }
  }

  ngOnInit(): void {
    this.idSolicitud = this.solicitudService.getIdSolicitud().toString();
    this.tipoSolicitud = this.solicitudService.getTipoSolicitud();

    this.initOrganizacionForm();
    this.getUserData();
    this.loadCatalogs();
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
    this.agregarTelefonoSede();
    this.agregarEmailSede();

    if (this.tipoSolicitud == 2) {
      this.organizacionForm.addControl('tipoOrganizacion', this.fb.control('', Validators.required));
      this.organizacionForm.addControl('actividades', this.fb.array([]));
      this.agregarActividadOrganizacion();
    }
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

  //#region ACTIVIDADES
  get actividadesOrganismo(): FormArray {
    return this.organizacionForm.get('actividades') as FormArray;
  }

  crearActividadFormGroup(): FormGroup {
    return this.fb.group({
      idActividad: ['', [Validators.required,]]
    });
  }

  agregarActividadOrganizacion(): void {
    if (this.actividadesOrganismo.length < this.maxActividades) {
      this.actividadesOrganismo.push(this.crearActividadFormGroup());
    }
  }

  eliminarActividadOrganizacion(index: number): void {
    this.actividadesOrganismo.removeAt(index);
  }
  //#endregion

  loadCatalogs() {
    const peticiones = {
      departamentos: this.gnralSrv.getAllDepartamento(),
      actividades: this.parametersService.getAllActividadbyTipo(2),
      tipoOranismos: this.gnralSrv.GetAllTipoOrganizaciones()
    }

    forkJoin(peticiones).pipe(
      catchError(error => {
        this.snackbarService.open('Ha ocurrido un error al cargar la información básica.', 'Error', 'error');
        return [];
      })
    ).subscribe({
      next: (response) => {
        let allSuccess = true;
        if (response.departamentos == null) {
          this.snackbarService.open('No se pudo consultar la lista de departamentos.', 'Error', 'error');
          allSuccess = false;
        } else {
          this.handleDeptosResponse(response.departamentos);
        }

        if (response.actividades == null) {
          this.snackbarService.open('No se pudo consultar la lista de actividades.', 'Error', 'error');
          allSuccess = false;
        } else {
          this.handleActividadesResponse(response.actividades);
        }

        if (response.tipoOranismos == null) {
          this.snackbarService.open('No se pudo consultar la lista de tipos de organismos.', 'Error', 'error');
          allSuccess = false;
        } else {
          this.handleTipoOrganizacionResponse(response.tipoOranismos);
        }

        if (allSuccess) {
          this.obtenerOrganizacion();
          this.getDataOrganizacion();
        }
      },
      error: (err) => {
        this.snackbarService.open(`Error inesperado: ${err}`, 'Error', 'error');
        console.error('Error detallado:', err);
      }
    });
  }

  handleDeptosResponse(data: any): void {
    this.deptoList = data;
    if (this.idSolicitud !== '0') {
      this.getDataSolicitud();
    } else {
      if (this.formIdentificacionOrganismo2.length > 0) {
        this.formIdentificacionOrganismo2[0].reset();
      }
      this.solicitudService.setStepFinish(1);
    }
  }

  handleActividadesResponse(data: any): void {
    this.typeActividad = data;
  }

  handleTipoOrganizacionResponse(data: any): void {
    this.tipoOrganiList = data;
  }

  obtenerOrganizacion() {
    const userId = this.isAuthenticated.result?.idUser;

    if (!userId) return;

    this.solicitudService.ObtenerOrganizacion(userId).subscribe((response) => {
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
      this.agregarTelefonoSede();
    }

    this.emails.clear();
    if (data.emails && data.emails.length > 0) {
      data.emails.forEach((email: any, index: number) => {
        if (index < this.maxEmails) {
          this.emails.push(this.fb.control(email, [Validators.required, Validators.email]));
        }
      });
    } else {
      this.agregarEmailSede();
    }

    if (data.sedes.length > 0) {
      data.sedes.forEach((sede: any, indice: number) => {
        this.addSedeForm(sede, (indice + 1));
      });
    } else {
      this.addSedeForm(this.dataInitForm2, 5);
    }

    if (this.tipoSolicitud == 2) {

      this.organizacionForm.patchValue({
        tipoOrganizacion: data.idTipoOrganizacion
      });

      this.actividadesOrganismo.clear();
      if (data.actividades && data.actividades.length > 0) {
        const hasSelected = data.actividades.some((item: any) => item.actividadSeleccionada);
        if (hasSelected) {
          data.actividades.forEach((actividad: any, index: number) => {
            if (index < this.maxActividades && actividad.actividadSeleccionada) {
              this.actividadesOrganismo.push(this.fb.group({ idActividad: actividad.idActividad }));
            }
          });
        } else {
          this.agregarActividadOrganizacion();
        }
      } else {
        this.agregarActividadOrganizacion();
      }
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

    this.solicitudService
      .getIdentificacionOrganismoSolicitud(3, isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        this.rutFile = data.result.rut?.name;
        this.camaraComercioFile = data.result.camaraComercio?.name;
        this.certificadoMatriculaFile = data.result.matriculaMercantil?.name;
      });
  }

  async getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);

    this.solicitudService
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

    if (id === null || id === undefined) return;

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
    this.solicitudService.setTipotipoOrganismo(element.value);
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  onSubmit() { }

  async addSedeForm(datos: any = '', posci: number) {
    if (this.formIdentificacionOrganismo2.length < 4) {
      // Máximo de 4 formularios
      const nuevoFormulario = this.fb.group({
        idSede: [datos.idSede],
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
        telefono: [datos.telefono || '', [
          Validators.required,
          Validators.minLength(7),
          Validators.maxLength(12),
          Validators.pattern('^[0-9]*$'),
        ],
        ],
        email: [datos.email || '', this.emailValidators],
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
    if (event === 'atras' && this.contador > 0) {
      this.contador--;
      return;
    }

    if (event === 'continuar') {
      const data = 'step1_complete';
      this.dataService.setSharedData(data);
      return;
    }

    switch (this.contador) {
      case 0:
        if (this.organizacionForm.invalid) {
          this.snackbarService.open('Por favor válida que el formulario esté correctamente diligenciado.', 'Error', 'error');
          return;
        }

        if(this.origen === 'verSolicitud') {
          //this.registerpaso1(origen);
          if (this.organizacionForm.dirty) {
            this.registerpaso1(origen);
          } else {
            this.contador++;
          }
        } else if(this.origen === 'verOrganizacion') {
          //this.contador++;
          if (this.organizacionForm.dirty) {
            this.registerpaso1(origen);
          } else {
            this.contador++;
          }
        } else {
          if (this.organizacionForm.dirty) {
            this.registerpaso1(origen);
          } else {
            this.contador++;
          }
        }

        break;
      case 1:

        const formsValid = this.formIdentificacionOrganismo2.some((form: FormGroup) => form.valid);

        if (!formsValid) {
          this.snackbarService.open('No se guardarán los cambios de formularios no diligenciados correctamente.', 'Advertencia', 'warning');
        }

        if(this.origen === 'verSolicitud') {
          //this.armarDataForm2();
          this.contador++;
        } else if(this.origen === 'verOrganizacion') {
          // this.insertUpdateOrganizacion()
          if(this.idSolicitud === '0') {
            this.contador++;
          } else {
            this.armarDataForm2();
          }
        } else {
          this.armarDataForm2();
        }
        break;
      case 2:
        if (this.rutFile != '' && this.camaraComercioFile != '') {
          this.registerPaso3();
        }
        break;
    }
  }

  changeForm(position = 0) {

    if (this.contador == 0) {
      const campos = [
        'direccionAtr1',
        'direccionAtr2',
        'direccionAtr3',
        'direccionAtr4',
        'direccionAtr5',
        'direccionAtr6',
        'direccionAtr7',
        'direccionAtr8',
      ];
      const direccion = campos
        .map((campo) => this.organizacionForm.value[campo])
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.organizacionForm.patchValue({ direccion });
    } else if (this.contador == 1) {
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
        telefono: element.value.telefono,
        email: element.value.email,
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

  bulldOrganizacionRequest(): any {
    const organizacion = this.organizacionForm.value;
    const emails = organizacion.emails.map((email: string) => ({ descripcionEmail: email }));
    const sedes = this.formIdentificacionOrganismo2.map((element: any) => {
      return {
        idSede: element.value.idSede,
        laboratorio: element.value.lab,
        direccion: element.value.direGn,
        nombreDepto: '',
        idDepto: element.value.depto,
        nombreCiudad: '',
        idCiudad: element.value.ciudad,
        telefono: element.value.telefono,
        email: element.value.email,
        usuarioCreacion: this.IdUsuario.toString(),
        direccionAtr1: element.value.campo1,
        direccionAtr2: element.value.campo2,
        direccionAtr3: element.value.campo3,
        direccionAtr4: element.value.campo4,
        direccionAtr5: element.value.campo5,
        direccionAtr6: element.value.campo6,
        direccionAtr7: element.value.campo7,
        direccionAtr8: element.value.campo8,
        direccionAtr9: '',
      };
    });

    let actividades = this.organizacion.actividades.map((actividad: any) => ({ idActividad: actividad.idActividad }));

    if (this.tipoSolicitud == 2) {
      actividades = organizacion.actividades.map((actividad: any) => ({ idActividad: actividad.idActividad }));
    }

    let objOrganizacion = {
      idOrganizacion: this.organizacion.idOrganizacion,
      idTipoOrganizacion: this.organizacion.idTipoOrganizacion,
      nombreTipoOrganizacion: '',
      razonsocial: organizacion.razonSocial,
      nit: organizacion.nit,
      direccionAtr1: organizacion.direccionAtr1.trim(),
      direccionAtr2: organizacion.direccionAtr2.trim(),
      direccionAtr3: organizacion.direccionAtr3.trim(),
      direccionAtr4: organizacion.direccionAtr4.trim(),
      direccionAtr5: organizacion.direccionAtr5?.trim(),
      direccionAtr6: organizacion.direccionAtr6?.trim(),
      direccionAtr7: organizacion.direccionAtr7?.trim(),
      direccionAtr8: organizacion.direccionAtr8?.trim(),
      direccionAtr9: '',
      direccion: organizacion.direccion,
      nombreDepto: '',
      idDepto: organizacion.idDepto,
      nombreCiudad: '',
      idCiudad: organizacion.idCiudad,
      telefonos: organizacion.telefonos,
      emails: emails,
      sedes: sedes,
      actividades: actividades,
      soportes: [],
      idUsuario: this.IdUsuario,
    }

    return objOrganizacion;
  }

  insertUpdateOrganizacion() {
    const dataOrg = this.bulldOrganizacionRequest();
    this.solicitudService.insertUpdateOrganizacion(dataOrg).subscribe((response: any) => {
      if (response.IsSuccess) {
        this.snackbarService.open('Los datos de la organización se han guardado correctamente. ', 'Correcto', 'success');
      }
    });
  }

  registerpaso1(origen: string) {
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    const organizacion = this.organizacionForm.value;
    const emails = organizacion.emails.map((email: string) => ({ descripcionEmail: email }));

    let actividades = this.organizacion.actividades.map((actividad: any) => ({ idActividad: actividad.idActividad }));

    if (this.tipoSolicitud == 2) {
      actividades = organizacion.actividades.map((actividad: any) => ({ idActividad: actividad.idActividad }));
    }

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
        TipoOrganizacion: organizacion.tipoOrganizacion ?? 0,
        actividades: actividades,
        date: fechaFormateada,
        paso: 1,
        pasoDescipcion: 'identificacionOrganismo',
        updateDate: fechaFormateada,
        usuarioCreacion: this.IdUsuario.toString(),
      },
      paso2: null,
      paso3: null,
    };

    this.solicitudService
      .InsertIdentificacionOrganismoSolicitud(dataEnv)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('La solicitud ha sido creada exitosamente, puede continuar diligenciando el registro. ', 'Correcto', 'success');
          this.idSolicitud = data.result.idSolicitudAutorizacion;
          this.solicitudService.setIdSolicitud(parseInt(this.idSolicitud));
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

    this.solicitudService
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

      this.solicitudService
        .InsertIdentificacionOrganismoSolicitud(data)
        .subscribe((data: any) => {
          if (data.isSuccess) {
            this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
            if (origen == 'siguiente') {
              this.solicitudService.setCurrentStep(2);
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

  ngOnDestroy() {
    sessionStorage.removeItem('origen');
  }
}
