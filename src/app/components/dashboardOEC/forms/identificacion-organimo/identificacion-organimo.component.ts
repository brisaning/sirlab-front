import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';
import { DataService } from 'src/app/services/common/data.service';
import { tipoOrganiListResult } from 'src/app/core/models/solicitudes';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Cities, Actividades, ActividadesOrganizaciones } from 'src/app/core/models/general.model';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { authsState } from 'src/app/state/auth/auth.state';
import { Store } from '@ngxs/store';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { catchError, forkJoin } from 'rxjs';
import { Step } from 'src/app/core/const/steps';
import { Actividad, Organizacion, SedeOrganizacion, SedesOrganizacion, SoporteOrganizacion } from 'src/app/models/organizacion.interface';
import { LoginAction } from 'src/app/state/auth/auth.actions';
import { Solicitud } from 'src/app/models/solicitud.interface';

@Component({
  selector: 'app-identificacion-organimo',
  templateUrl: './identificacion-organimo.component.html',
  styleUrls: ['./identificacion-organimo.component.scss'],
})
export class IdentificacionOrganimoComponent implements OnInit {

  rangeArray(arg0: number): any {
    throw new Error('Method not implemented.');
  }
  @Input() idSolicitud: string = '0';
  @Input() tipoSolicitud!: number;
  @Output() changeIcon = new EventEmitter<number>();

  sedesForms: FormGroup[] = [];
  cityList: Cities[] = [];
  deptoList: Cities[] = [];

  cityList1: Cities[] = [];
  cityList2: Cities[] = [];
  cityList3: Cities[] = [];
  cityList4: Cities[] = [];

  cityLists = [this.cityList, this.cityList1, this.cityList2, this.cityList3, this.cityList4];

  rutFile = '';
  camaraComercioFile = '';
  certificadoMatriculaFile = '';

  isAuthenticated = this.store.selectSnapshot(authsState);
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
  typeActividadesOrganizacion: ActividadesOrganizaciones[] = [
    {
      idActividadesOrganizacion: 0,
      descripcion: 'Evaluación de gases de escape de vehículos ciclo Otto'
    },
    {
      idActividadesOrganizacion: 1,
      descripcion: 'Evaluación de emisiones de escape de humo generadas por fuentes móviles ciclo diesel'
    },
    {
      idActividadesOrganizacion: 2,
      descripcion: 'Evaluación de gases de escape de motocicletas 4 tiempos'
    },
    {
      idActividadesOrganizacion: 3,
      descripcion: 'Evaluación de gases de escape de motocicletas 2 tiempos'
    }];

  commonValidators = [
    Validators.required,
    Validators.minLength(1),
    Validators.maxLength(50),
  ];

  emailValidators = [Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)];

  contador = 0;
  origen: any;

  sedeInitForm = {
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
  maxEmails = 8;
  maxSedes = 4;
  maxActividades = 4;
  idOrganizacion = 0;
  soportesOrganizacion: SoporteOrganizacion[] = [];
  orgRutFileName = '';
  orgCamaraFileName = '';
  orgMatriculaFileName = '';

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
    this.obtenerOrganizacion();
  }

  initOrganizacionForm(): void {
    this.organizacionForm = this.fb.group({
      razonSocial: [null, [Validators.required, Validators.minLength(4), Validators.maxLength(80)]],
      nit: [null, [Validators.required, Validators.minLength(10), Validators.maxLength(10)]],
      idCiudad: [null, [Validators.required]],
      nombreCiudad: [null],
      idDepto: [null, [Validators.required]],
      nombreDepto: [null],
      direccionAtr1: [null, this.commonValidators],
      direccionAtr2: [null, this.commonValidators],
      direccionAtr3: [null, this.commonValidators],
      direccionAtr4: [null, this.commonValidators],
      direccionAtr5: [null, Validators.maxLength(30)],
      direccionAtr6: [null, Validators.maxLength(30)],
      direccionAtr7: [null, Validators.maxLength(30)],
      direccionAtr8: [null, Validators.maxLength(30)],
      direccion: [null, Validators.required],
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
    this.loadDepartamentos();
    this.loadActividades();
    this.loadTipoOrganismos();
  }

  loadDepartamentos() {
    this.gnralSrv.getAllDepartamento().pipe(
      catchError(error => {
        this.snackbarService.open('Ha ocurrido un error al cargar la lista de departamentos.', 'Error', 'error');
        return [];
      })
    ).subscribe({
      next: (response) => {
        if (response == null) {
          this.snackbarService.open('No se pudo consultar la lista de departamentos.', 'Error', 'error');
        } else {
          this.handleDeptosResponse(response);
        }
      },
      error: (err) => {
        this.snackbarService.open(`Error inesperado al cargar departamentos: ${err}`, 'Error', 'error');
        console.error('Error detallado:', err);
      }
    });
  }

  loadActividades() {
    this.parametersService.getAllActividadbyTipo(2).pipe(
      catchError(error => {
        this.snackbarService.open('Ha ocurrido un error al cargar la lista de actividades.', 'Error', 'error');
        return [];
      })
    ).subscribe({
      next: (response) => {
        if (response == null) {
          this.snackbarService.open('No se pudo consultar la lista de actividades.', 'Error', 'error');
        } else {
          this.handleActividadesResponse(response);
        }
      },
      error: (err) => {
        this.snackbarService.open(`Error inesperado al cargar actividades: ${err}`, 'Error', 'error');
        console.error('Error detallado:', err);
      }
    });
  }

  loadTipoOrganismos() {
    this.gnralSrv.GetAllTipoOrganizaciones().pipe(
      catchError(error => {
        this.snackbarService.open('Ha ocurrido un error al cargar la lista de tipos de organismos.', 'Error', 'error');
        return [];
      })
    ).subscribe({
      next: (response) => {
        if (response == null) {
          this.snackbarService.open('No se pudo consultar la lista de tipos de organismos.', 'Error', 'error');
        } else {
          this.handleTipoOrganizacionResponse(response);
        }
      },
      error: (err) => {
        this.snackbarService.open(`Error inesperado al cargar tipos de organismos: ${err}`, 'Error', 'error');
        console.error('Error detallado:', err);
      }
    });
  }

  handleDeptosResponse(data: any): void {
    this.deptoList = data;
    if (this.idSolicitud !== '0') {
      this.getDataSolicitud();
    } else {
      if (this.sedesForms.length > 0) {
        this.sedesForms[0].reset();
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

  handleActividadesOrganizacionResponse(data: any): void {
    this.typeActividadesOrganizacion = data;
  }

  obtenerOrganizacion() {
    const userId = this.isAuthenticated.result?.idUser;

    if (!userId) return;

    this.solicitudService.ObtenerOrganizacion(userId).subscribe((response) => {
      this.organizacion = response.result;
      this.idOrganizacion = this.organizacion.idOrganizacion;
      this.soportesOrganizacion = this.organizacion.soportes;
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
      this.sedesForms = [];
      data.sedes.forEach((sede: any, indice: number) => {
        this.addSedeForm(sede, (indice + 1));
      });
    } else {
      this.sedesForms = [];
      this.addSedeForm(this.sedeInitForm, 5);
    }

    if (data.soportes.length > 0) {
      if (data.soportes.findIndex((s: any) => s.tipoArchivo == 'RUT') >= 0) {
        let rut = data.soportes.find((s: any) => s.tipoArchivo == 'RUT');
        this.orgRutFileName = rut.nombreArchivo;
      }
      if (data.soportes.findIndex((s: any) => s.tipoArchivo == 'CAMARA_COMERCIO') >= 0) {
        let cam_com = data.soportes.find((s: any) => s.tipoArchivo == 'CAMARA_COMERCIO');
        this.orgCamaraFileName = cam_com.nombreArchivo;
      }
      if (data.soportes.findIndex((s: any) => s.tipoArchivo == 'MATRICULA') >= 0) {
        let mat = data.soportes.find((s: any) => s.tipoArchivo == 'MATRICULA');
        this.orgMatriculaFileName = mat.nombreArchivo;
      }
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
    if (this.sedesForms.length > 1) {
      this.sedesForms.splice(index, 1);
    }
  }

  getcitySelect(idCity: number, list: number) {
    if (list == 1) {
      let posic = list - 1;
      this.sedesForms[posic].patchValue({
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

  async changeAct(element: any) {
    this.solicitudService.setTipotipoOrganismo(element.value);
    var datosactividades = await this.gnralSrv.GetAllActividadesOrganizaciones();
    if (!datosactividades) {
      this.snackbarService.open('Ha ocurrido un error al cargar la lista de actividades de organismos.', 'Error', 'error');
      datosactividades = [];
    }
    // this.organizacionForm.set('actividades') as FormArray;
    //this.organizacionForm.controls["actividades"] = datosactividades;
  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  onSubmit() { }

  async addSedeForm(datos: any = '', posci: number) {
    if (this.sedesForms.length < 4) {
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

      this.sedesForms.push(nuevoFormulario);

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
      case Step.Step0:
        if (this.organizacionForm.invalid) {
          this.snackbarService.open('Por favor válida que el formulario esté correctamente diligenciado.', 'Error', 'error');
          return;
        }

        if (this.origen === 'verSolicitud') {
          this.contador++;
          return;
        }

        if (this.origen === 'verOrganizacion') {
          if (this.organizacionForm.dirty) {
            this.insertOrganizacion();
          } else {
            this.contador++;
          }
        } else {
          if (this.organizacionForm.dirty) {
            this.insertOrganizacion();
          } else {
            this.contador++;
          }
        }

        break;
      case Step.Step1:

        this.sedesForms.forEach((form: FormGroup) => {
          form.markAllAsTouched();
          form.updateValueAndValidity();
        });

        const formsValid = this.sedesForms.every((form: FormGroup) => form.valid);
        const formsTouched = this.sedesForms.some((form: FormGroup) => form.touched);

        if (!formsValid) {
          this.snackbarService.open('No se guardarán los cambios de formularios no diligenciados correctamente.', 'Advertencia', 'warning');
          return;
        }

        if (this.origen === 'verSolicitud') {
          this.contador++;
          return;
        }

        if (this.origen === 'verOrganizacion') {
          if (formsTouched) {
            this.insertSedes();
          } else {
            this.contador++;
          }
        } else {
          if (formsTouched) {
            this.insertSedes();
          } else {
            this.contador++;
          }
        }

        break;
      case Step.Step2:
        // if (this.rutFile != '' && this.camaraComercioFile != '') {
        //   this.registerPaso3();
        // }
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
          (campo) => this.sedesForms[position].value[campo]
        )
        .filter((valor) => !!valor) // Filtrar valores no nulos o indefinidos
        .join(' ');

      this.sedesForms[position].patchValue({ direGn });
    }
  }

  buildOrganizacionRequest(): Organizacion {

    const organizacionForm = this.organizacionForm.value;
    const emails = organizacionForm.emails.map((email: string) => email);
    let actividades = this.organizacion.actividades;
    let tipoOrganizacion = this.organizacion.idTipoOrganizacion;

    if (this.tipoSolicitud == 2) {
      actividades = organizacionForm.actividades.map(
        (actividad: Actividad) => ({
          idActividad: actividad.idActividad,
          idMatriz: 0,
          idComponent: 0,
          descripcion: '',
          actividadSeleccionada: true
        })
      );

      tipoOrganizacion = Number(organizacionForm.tipoOrganizacion);
    }

    const organizacion: Organizacion = {
      idOrganizacion: this.organizacion.idOrganizacion,
      idTipoOrganizacion: tipoOrganizacion,
      idUsuario: Number(this.IdUsuario),
      nombreTipoOrganizacion: '',
      razonSocial: organizacionForm.razonSocial,
      nit: organizacionForm.nit,
      idCiudad: organizacionForm.idCiudad,
      nombreCiudad: '',
      idDepto: organizacionForm.idDepto,
      nombreDepto: '',
      direccion: organizacionForm.direccion,
      direccionAtr1: organizacionForm.direccionAtr1.trim(),
      direccionAtr2: organizacionForm.direccionAtr2.trim(),
      direccionAtr3: organizacionForm.direccionAtr3.trim(),
      direccionAtr4: organizacionForm.direccionAtr4.trim(),
      direccionAtr5: organizacionForm.direccionAtr5?.trim(),
      direccionAtr6: organizacionForm.direccionAtr6?.trim(),
      direccionAtr7: organizacionForm.direccionAtr7?.trim(),
      direccionAtr8: organizacionForm.direccionAtr8?.trim(),
      direccionAtr9: '',
      actividades: actividades,
      telefonos: organizacionForm.telefonos,
      emails: emails,
      sedes: []
    }

    return organizacion;
  }

  insertOrganizacion(): void {
    const organizacion: Organizacion = this.buildOrganizacionRequest();
    this.solicitudService.insertUpdateOrganizacion(organizacion).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }
      this.idOrganizacion = response.result.idOrganizacion;
      this.isAuthenticated.idOrganizacion = this.idOrganizacion;
      this.isAuthenticated.result.oec = { ...organizacion };
      let sessionObj = { ...this.isAuthenticated };

      this.store.dispatch(new LoginAction(sessionObj));
      this.changeIcon.emit(this.idOrganizacion);

      this.contador++;
      this.snackbarService.open('Los datos de la organización se han guardado correctamente. ', 'Correcto', 'success');
      this.obtenerOrganizacion();
    });
  }

  buildSedesRequest(): SedesOrganizacion {
    const sedes: SedeOrganizacion[] = this.sedesForms.map((element: any) => {
      return {
        idSede: Number(element.value.idSede),
        laboratorio: element.value.lab,
        idCiudad: Number(element.value.ciudad),
        nombreCiudad: '',
        idDepto: Number(element.value.depto),
        nombreDepto: '',
        direccion: element.value.direGn,
        direccionAtr1: element.value.campo1,
        direccionAtr2: element.value.campo2,
        direccionAtr3: element.value.campo3,
        direccionAtr4: element.value.campo4,
        direccionAtr5: element.value.campo5,
        direccionAtr6: element.value.campo6,
        direccionAtr7: element.value.campo7,
        direccionAtr8: element.value.campo8,
        direccionAtr9: '',
        telefono: element.value.telefono,
        email: element.value.email
      };
    });

    const sedeRequest: SedesOrganizacion = {
      idOrganizacion: this.idOrganizacion,
      idUsuario: Number(this.IdUsuario),
      sedes: sedes
    };

    return sedeRequest;
  }

  insertSedes() {
    const sedeRequest: SedesOrganizacion = this.buildSedesRequest();
    this.solicitudService.insertUpdateSedes(sedeRequest).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }

      this.contador++;
      this.snackbarService.open('Los datos de las sedes se han guardado correctamente. ', 'Correcto', 'success');
      this.sedesForms = [];
      this.obtenerOrganizacion();
    });
  }

  insertSoporte(soporte: SoporteOrganizacion) {
    this.solicitudService.insertUpdateSoporte(soporte).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }

      this.snackbarService.open('El documento ha sido guardado correctamente. ', 'Correcto', 'success');
      this.obtenerOrganizacion();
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

  addFile(base64File: string, fileName: string): void {

    if (base64File == 'archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File = '';
      return;
    }

    let tipoArchivo = '';

    switch (fileName) {
      case 'rut':
        tipoArchivo = 'RUT';
        this.orgRutFileName = `${tipoArchivo}_ORG_${this.idOrganizacion}`;
        break;
      case 'camara':
        tipoArchivo = 'CAMARA_COMERCIO';
        this.orgCamaraFileName = `${tipoArchivo}_ORG_${this.idOrganizacion}`;
        break;
      case 'certificado':
        tipoArchivo = 'MATRICULA';
        this.orgMatriculaFileName = `${tipoArchivo}_ORG_${this.idOrganizacion}`;
        break;
    }

    this.soportesOrganizacion = this.soportesOrganizacion.filter(element => element.tipoArchivo !== tipoArchivo);

    const nombreArchivo = `${tipoArchivo}_ORG_${this.idOrganizacion}`;
    const soporte: SoporteOrganizacion = {
      name: '',
      idOrganizacion: this.idOrganizacion,
      soporte: 1,
      idUsuario: Number(this.IdUsuario),
      tipoArchivo: tipoArchivo,
      nombreArchivo: nombreArchivo,
      extension: 'pdf',
      base64: base64File
    }

    this.soportesOrganizacion.push(soporte);

    this.insertSoporte(soporte);
  }

  insertUpdateSolicitud() {
    const solicitud: Solicitud = {
      idSolicitud: Number(this.idSolicitud),
      idOrganizacion: this.idOrganizacion,
      idUsuario: Number(this.IdUsuario),
      tipoSolicitud: this.tipoSolicitud
    };

    this.solicitudService.InsertUpdateSolicitud(solicitud).subscribe((response: any) => {
      if (!response.isSuccess) {
        this.snackbarService.open(response.messages, 'Error', 'error');
        return;
      }

      this.snackbarService.open('La solicitud se ha creado correctamente. ', 'Correcto', 'success');
      this.solicitudService.setCurrentStep(2);

      if (this.idSolicitud === '0') {
        this.idSolicitud = response.result.idSolicitud.toString();
        let tipo = this.tipoSolicitud == 1 ? 'acreditacion' : 'autorizacion';
        this.route.navigate([`/dashboardOEC/${tipo}/editarSolicitud/${this.idSolicitud}`]);
      }
    });
  }

  atras() {
    this.contador = 1;
  }

  siguiente() {

    const existeRut = this.soportesOrganizacion.some(obj => obj.tipoArchivo === 'RUT');
    const existeCamara = this.soportesOrganizacion.some(obj => obj.tipoArchivo === 'CAMARA_COMERCIO');

    if (!existeRut || !existeCamara) {
      this.snackbarService.open('Debe adjuntar los documentos RUT y CÁMARA de COMERCIO.', 'Error', 'error');
      return;
    }

    if (this.tipoSolicitud === 3) {
      this.solicitudService.setCurrentStep(2);
      return;
    }

    if (this.idSolicitud === '0') {
      this.insertUpdateSolicitud();
      return;
    }

    this.solicitudService.setCurrentStep(2);
  }

  ngOnDestroy() {
    sessionStorage.removeItem('origen');
  }
}
