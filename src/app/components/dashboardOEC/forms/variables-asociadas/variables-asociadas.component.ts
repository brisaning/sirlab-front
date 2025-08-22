import { ChangeDetectorRef, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { authsState } from 'src/app/state/auth/auth.state';
import { Actividades, Cities, Equipos, Item, actionTable, headerTable } from 'src/app/core/models/general.model';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from '../../../../core/const/action';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Store } from '@ngxs/store';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { take } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-variables-asociadas',
  templateUrl: './variables-asociadas.component.html',
  styleUrls: ['./variables-asociadas.component.scss']
})


export class VariablesAsociadasComponent {
  openedDocType: 'academico' | 'experiencia' | 'curso' | null = null;
  safePdfUrl: SafeResourceUrl | null = null;
  showIframe = false;
  @Input() template!: TemplateRef<any>;
  @Input() context?: any;

  @Input()
  idSolicitud!: string;

  @Input()
  tipoSolicitud!: number;

  contador = 0;

  @ViewChild('createActividadPersonal', { static: true })
  createActividadPersonalTemplate!: TemplateRef<any>;

  @ViewChild('viewActividadPersonal', { static: true })
  viewActividadPersonalTemplate!: TemplateRef<any>;


  @ViewChild('deleteActividadPersonal', { static: true })
  deleteHumanoTemplate!: TemplateRef<any>;

  @ViewChild('createActividadPersonal1', { static: true })
  createActividadPersonalTemplate1!: TemplateRef<any>;

  @ViewChild('deleteActividadPersonal1', { static: true })
  deleteHumanoTemplate1!: TemplateRef<any>;

  @ViewChild('viewActividadPersonal1', { static: true })
  viewActividadPersonalTemplate1!: TemplateRef<any>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  headersVariables: headerTable[] = [
    { name: 'Actividad', descripcion: 'actividad' },
    { name: 'Equipo', descripcion: 'equipo' },
    { name: 'Marca Equipo', descripcion: 'marcaEquipo' },
    { name: 'No. Serie', descripcion: 'numeroSerie' },
    { name: 'Marca Banco', descripcion: 'marcaBanco' },
    { name: 'No. Serie Banco', descripcion: 'serieBanco' },
    { name: 'Software Aplicacion', descripcion: 'softwareAplicacion' },
  ];

  headersPersonal: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'Identificación', descripcion: 'numeroIdentificacion' },
    { name: 'Cargo', descripcion: 'cargo' },
    { name: 'Experiencia', descripcion: 'experiencia' },
    { name: 'Formación Académica', descripcion: 'IdFormacionAcademica' },
    { name: 'Curso Relacionado', descripcion: 'cursoRelacionado' },
  ];  

  metodo = 'El método se mostrara después de seleccionar el tipo de actividad a autorizar';

  idDepetoSelect = 0;
  idCiudadSelect = 0;
  data: any[] = [];
  dataPersonal: any[] = [];

  actions: actionTable[] =
    [
      { icon: 'visibility', id: 4, msg: 'Ver' },
      { icon: 'edit', id: 2, msg: 'Editar' },
      { icon: 'delete', id: 3, msg: 'Eliminar' },
    ];

  actions2: actionTable[] =
    [
      { icon: 'visibility', id: 4, msg: 'Ver' },
      { icon: 'edit', id: 2, msg: 'Editar' },
      { icon: 'delete', id: 3, msg: 'Eliminar' },
    ];

  name: string = '';
  descr: string = '';
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  IdUsuario = '';
  actividad = '';
  elementSelect: any = {};
  formActividadPersonal: FormGroup;
  formActividadPersonal1: FormGroup;
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  cityList: Cities[] = [];
  deptoList: Cities[] = [];

  typeEquipo: Equipos[] = [];

  typeActividad: Actividades[] = [];

  formacionAcademica: Item[] = [
    {
      id: 1,
      descripcion: 'Técnico',
    },
    {
      id: 2,
      descripcion: 'Tecnológo',
    },
    {
      id: 3,
      descripcion: 'Profesional',
    },
  ];

  Ficha_tecnica = '';
  Carta_Proveedor_Software = '';
  soporte_acdemico = '';
  soporte_experiencia = '';
  soporte_curso = '';
  origen: any;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private store: Store,
    private solicitudesSrv: SolicitudesService,
    private gnralSrv: GeneralhttpService,
    private snackbarService: SnackbarService,
    private parametersService: ParametersService,
    private sanitizer: DomSanitizer
  ) {
    this.formActividadPersonal = this.fb.group({
      actividad: ['', [Validators.required]],
      actividadName: ['', [Validators.required]],
      equipo: ['', [Validators.required]],
      equipoName: ['', [Validators.required]],
      marcaEquipo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      noSerie: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      marcaBanco: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      noSerieBanco: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      softwareAplicacion: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      proveedorSoftware: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      sede: ['', [Validators.required,]],
      dpeto: ['', [Validators.required]],
      ciudad: ['', [Validators.required,]],
      direccion: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(50)]],
      ficha_tecnica: ['', [Validators.required]],
      carta_proveedor: ['', [Validators.required]],
    });

    this.formActividadPersonal1 = this.fb.group({
      nombres: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      numeroIdentificacion: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(10)]],
      cargo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      experiencia: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(50)]],
      formacionAcademica: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      cursoRelacionado: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      soporte_acdemico: ['', [Validators.required]],
      soporte_experiencia: ['', [Validators.required]],
      soporte_curso: ['', [Validators.required]],
    });

    this.getUserData();
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit(): void {
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();  
    this.getAlcanceAutorizacion(); 
    this.getDepto();
    this.getAllActividad();
    this.getAllActividadbyTipo();    
  }

  getAlcanceAutorizacion() {
  this.solicitudesSrv
    .getAlcanceAutorizacion(parseInt(this.idSolicitud))
    .subscribe((response) => {
      if (response) {
        this.data = response.variables.map((v: any) => ({
          actividad: v.actividad,
          equipo: v.equipo,
          marcaEquipo: v.marcaEquipo,
          numSerieEquipo: v.numSerieEquipo,
          marcaBanco: v.marcaBanco,
          numSerieBanco: v.numSerieBanco,
          software: v.software
        }));

        this.dataPersonal = response.personal.map((p: any) => ({
          nombre: p.nombres,
          identificacion: p.identificacion,
          cargo: p.cargo,
          experiencia: p.experiencia,
          formacionAcademica: p.formacionAcademica,
          documentacion: p.curso
        }));

         this.tableComp.cargeData();
      }
    });
  }

  async getAllActividad() {
  try {
    const data = await firstValueFrom(this.parametersService.getAllActividad());
    if (data) {
      this.typeActividad = data;
    } else {
      this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
    }
  } catch (error) {
    this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
  } finally {
    this.getAllClaseEquipo();
  }
}

  getAllActividadbyTipo() {
    this.parametersService.getAllActividadbyTipo(2).subscribe((data) => {
      if (data) {
        this.typeActividad = data;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
      this.getAllClaseEquipo();
    });

  }
  getAllClaseEquipo() {
    this.parametersService.getAllClaseEquipo().subscribe((data) => {
      if (data) {
        this.typeEquipo = data;
      } else {
        //this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  getCities(element: any) {
    let id = this.idDepetoSelect !== 0 ? element : element.value;
    this.gnralSrv.getCiudadByDeptoId(id).subscribe((data) => {
      if (data !== undefined) {
        this.cityList = data;
        if (this.idDepetoSelect !== 0) {
          this.getcitySelect();
        }
      } else {
      }
    });

  }

  getCities2(idDepartamento: number, idCiudad: number, formulario: string) {
    this.gnralSrv.getCiudadByDeptoId(idDepartamento).subscribe((data: any) => {
      if (data !== undefined) {
        const ciudad = data.find((data: { idCiudad: number; }) => data.idCiudad === idCiudad);
        this.cityList = data;

        if (formulario == 'ActividadEquipo') {
          this.formActividadPersonal.patchValue({
            ciudad: idCiudad,
          });
        }
      } else {
        console.error('La solicitud no fue exitosa');
      }
    });

  }

  getDepto() {
    this.gnralSrv.getAllDepartamento().subscribe((data) => {
      if (data !== undefined) {
        this.deptoList = data;
        if (this.idSolicitud !== '') {
          this.getDataSolicitud();
        }
      } else {
      }
    });
  }

  getcitySelect() {
    this.formActividadPersonal.patchValue({
      ciudad: this.idCiudadSelect,
    });
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .getActividadEquipos(isSol)
      .subscribe((data: any) => {
        if (data !== undefined) {

        } else {

        }
      });
  }

  changeSelet(value: any, elementSelec: string) {
    if (elementSelec == 'Act') {
      const actividadEncontrada = this.typeActividad.find(act => act.idActividad === value.value);

      this.formActividadPersonal.patchValue({
        actividadName: actividadEncontrada?.descripcion
      })
    }
    else if (elementSelec == 'Equipo') {
      const equipo = this.typeEquipo.find(act => act.idClaseEquipo === value.value);

      this.formActividadPersonal.patchValue({
        equipoName: equipo?.descripcion
      })
    }
  }

  handleAction(actionElement: any) {
    this.elementSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this.name = 'Marca Equipo';
      this.descr = 'Actividad: ' + actionElement.element.actividad + '  Equipo: ' + actionElement.element.equipo + '  Marca equipo: ' + actionElement.element.marcaEquipo;
      this.openDialogWithTemplate(this.viewActividadPersonalTemplate, '600px', '600px');
      this.actividad == 'ver';
    } else if (Action.update === actionElement.action) {
      const fechaSeleccionada = new Date(actionElement.element.fechaConFormato);

      this.getCities2(this.elementSelect.idDepartamento, this.elementSelect.idCiudad, 'ActividadEquipo');

      this.formActividadPersonal.patchValue({
        actividad: this.elementSelect.idActividad,
        actividadName: this.elementSelect.actividadName,
        equipo: this.elementSelect.equipo,
        equipoName: this.elementSelect.equipoName,
        marcaEquipo: this.elementSelect.marcaEquipo,
        noSerie: this.elementSelect.numeroSerie,
        marcaBanco: this.elementSelect.marcaBanco,
        noSerieBanco: this.elementSelect.serieBanco,
        softwareAplicacion: this.elementSelect.softwareAplicacion,
        proveedorSoftware: this.elementSelect.proveedorSoftware,
        sede: this.elementSelect.sede,
        dpeto: this.elementSelect.idDepartamento,
        direccion: this.elementSelect.direccion,
        ficha_tecnica: this.elementSelect.fichaTecnica,
        carta_proveedor: this.elementSelect.cartaProveedor
      });
      this.actividad = 'editar';
      this.openDialogWithTemplate(this.createActividadPersonalTemplate, '800px', '80%');

    } else if (Action.delete === actionElement.action) {
      this.actividad = 'eliminar';
      this.openDialogWithTemplate(this.deleteHumanoTemplate, '300px', '600px');
    }

  }


  openPDF(base64: string, docType: 'academico' | 'experiencia' | 'curso') {
    const pdfData = 'data:application/pdf;base64,' + base64;
    this.safePdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(pdfData);
    this.openedDocType = docType;
  }

  closePDF() {
    this.openedDocType = null;
    this.safePdfUrl = null;
  }

  handleAction2(actionElement: any) {
    this.elementSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this.name = 'Personal';
      this.descr = 'Detalles del personal';
      this.openDialogWithTemplate(this.viewActividadPersonalTemplate1, '600px', '600px');
      this.actividad == 'ver';
    } else if (Action.update === actionElement.action) {
      this.formActividadPersonal1.patchValue({
        nombres: this.elementSelect.nombres,
        numeroIdentificacion: this.elementSelect.numeroIdentificacion,
        cargo: this.elementSelect.cargo,
        experiencia: this.elementSelect.experiencia,
        IdFormacionAcademica: this.elementSelect.formacionAcademica,
        cursoRelacionado: this.elementSelect.cursoRelacionado,
        soporte_acdemico: this.elementSelect.soporte_acdemico,
        soporte_experiencia: this.elementSelect.soporte_experiencia,
        soporte_curso: this.elementSelect.soporte_curso,
        Descripcion: this.elementSelect.nombres,
        usuarioCreacion: '',
        usuarioModificacion: '',
        idSolicitud: this.idSolicitud,
        idActividad: 0,
      });
      this.actividad = 'editar';
      this.openDialogWithTemplate(this.createActividadPersonalTemplate1, '800px', '80%');

    } else if (Action.delete === actionElement.action) {
      this.actividad = 'eliminar';
      this.openDialogWithTemplate(this.deleteHumanoTemplate1, '300px', '600px');
    }
  }

  openDialogCustom(name: string, descr: string) {
    this.dialogService
      .openDialog({
        title: name,
        content: descr,
      })
      .afterClosed()
      .subscribe((res) => {
      });
  }

  showFormActividadPersonal() {
    this.getAllActividad();
    this.formActividadPersonal.reset();
    this.actividad = 'crear';
    this.openDialogWithTemplate(this.createActividadPersonalTemplate, '800px', '80%');
  }

  showFormActividadPersonal2() {
    this.formActividadPersonal.reset();
    this.actividad = 'crear';
    this.openDialogWithTemplate(this.createActividadPersonalTemplate1, '600px', '80%');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect,
        context: this
      },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  async addActividadPersonal() {
    if (this.formActividadPersonal1.valid) {
      const fechaFormateada = this.formatFecha();
      const showFechaAux = fechaFormateada.split('T');
      const showFecha = showFechaAux[0];


      let info = {
        nombres: this.formActividadPersonal1.value.nombres,
        numeroIdentificacion: this.formActividadPersonal1.value.numeroIdentificacion,
        cargo: this.formActividadPersonal1.value.cargo,
        experiencia: this.formActividadPersonal1.value.experiencia,
        IdFormacionAcademica: this.formActividadPersonal1.value.formacionAcademica,
        cursoRelacionado: this.formActividadPersonal1.value.cursoRelacionado,
        soporte_acdemico: this.formActividadPersonal1.value.soporte_acdemico,
        soporte_experiencia: this.formActividadPersonal1.value.soporte_experiencia,
        soporte_curso: this.formActividadPersonal1.value.soporte_curso,
        Descripcion: this.formActividadPersonal1.value.nombres,
        usuarioCreacion: '',
        usuarioModificacion: '',
        idSolicitud: this.idSolicitud,
        idActividad: 0,


      }

      
      if (this.actividad == 'crear') {
        let serviceAnswer = await this.guardarRegistroPersonal(info);
        if (serviceAnswer) {
          this.dataPersonal.push(info);
        } else {
          this.snackbarService.open('Error al guardar el registro', 'Error', 'error');
        }
      }

      if (this.actividad == 'editar') {
        let index = this.dataPersonal.findIndex(d => d === this.elementSelect);
        this.dataPersonal[index] = info;
      }

      this.cdr.detectChanges();
      this.tableComp.cargeData();
      this.closeDialog();
    }

  }


  formatFecha() {
    const fechaSeleccionada = this.formActividadPersonal.value.fechaAutorizacion;
    const fechaObjeto = new Date(fechaSeleccionada);
    const year = fechaObjeto.getFullYear();
    const month = fechaObjeto.getMonth() + 1;
    const day = fechaObjeto.getDate();
    const formattedMonth = month < 10 ? `0${month}` : month;
    const formattedDay = day < 10 ? `0${day}` : day;
    const fechaFormateada = `${year}-${formattedMonth}-${formattedDay}T00:00:00.000Z`;

    return (fechaFormateada);

  }

  eliminarActividadPersonal() {
    let index = this.elementSelect.index - 1;
    this.data.splice(index, 1);
    this.cdr.detectChanges();
    this.tableComp.cargeData();

    this.closeDialog();

  }

  eliminarActividadPersonal1() {
    let index = this.elementSelect.index - 1;
    this.dataPersonal.splice(index, 1);
    this.cdr.detectChanges();
    this.tableComp.cargeData();

    this.closeDialog();

  }

  getUserData() {
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  getFormacionDescripcion(id: number): string {
    const found = this.formacionAcademica.find(x => x.id === id);
    return found ? found.descripcion : 'N/A';
  }

  async addActividadEquipo() {


    if (!this.formActividadPersonal.valid) {
      return;
    }
      let data: any = {
        idSolicitud: this.idSolicitud,
        IdTipoSolicitud: this.tipoSolicitud,
        idActividad: this.formActividadPersonal.value.actividad,
        actividad: this.formActividadPersonal.value.actividadName,
        equipo: this.formActividadPersonal.value.equipoName,
        idClaseEquipo: this.formActividadPersonal.value.equipo,
        marcaEquipo: this.formActividadPersonal.value.marcaEquipo,
        numeroSerie: this.formActividadPersonal.value.noSerie,
        marcaBanco: this.formActividadPersonal.value.marcaBanco,
        serieBanco: this.formActividadPersonal.value.noSerieBanco,
        softwareAplicacion: this.formActividadPersonal.value.softwareAplicacion,
        proveedorSoftware: this.formActividadPersonal.value.proveedorSoftware,
        sede: this.formActividadPersonal.value.sede,
        idDepartamento: this.formActividadPersonal.value.dpeto,
        idCiudad: this.formActividadPersonal.value.ciudad,
        direccion: this.formActividadPersonal.value.direccion,
        fichaTecnica: this.formActividadPersonal.value.ficha_tecnica,
        cartaProveedor: this.formActividadPersonal.value.carta_proveedor,
        usuarioCreacion: this.IdUsuario.toString(),
      }
      
      
      
      let serviceAnswer = await this.guardarRegistroActividad(data);
      if(this.actividad === "editar" && serviceAnswer){
        let index = this.data.findIndex(d => d === this.elementSelect);
        this.data[index] = data;
      }
      if(this.actividad === "crear" && serviceAnswer){
        this.data.push(data);
      }
      this.tableComp.cargeData();
      this.formActividadPersonal.reset();
      this.closeDialog();
  }

  clickAtras() {
    this.solicitudesSrv.getCurrentStep().pipe(
      take(1)
    ).subscribe(currentStep => {
      this.solicitudesSrv.setCurrentStep(currentStep - 1);
    });
  }

  clickSiguiente() {
    if (this.data.length > 0) {
      this.contador = 1;
    } else {
      this.snackbarService.open('Ingresa por lo menos una actividad - equipo.', 'Error', 'error');
    }
  }

  GuardarPaso() {
    if (this.contador == 0 && this.data.length > 0) {
      this.snackbarService.open('Correcto', 'Correcto', 'success');
      this.contador = 1;
    } else {
      const fechaActual = new Date();
      const fechaFormateada = fechaActual.toISOString();
      this.solicitudesSrv.setCurrentStep(4);
    }
    /* VAP coreccion 24/09/2024 Hora 11:39 pm
    if (this.dataPersonal.length>0) {
      let data = {
        personal: this.dataPersonal,
        "usuarioCreacion": this.IdUsuario.toString(),
        "usuarioModificacion": this.IdUsuario.toString()
      }
      this.solicitudesSrv
        .InsertActividadPersonalSolicitud(data)
        .subscribe((data: any) => {
          if (data.isSuccess) {
            this.snackbarService.open('Datos guardados correctamente', 'Correcto', 'success');
           
          } else {
            this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde.', 'Error', 'error');
          }
        });
      } else {
        this.snackbarService.open('Registra por lo menos una Actividad - Equipo.', 'Error', 'error');
      }
    }
*/


  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

  async guardarRegistroActividad(data: any): Promise<boolean> {
    try {
      const response: any = await this.solicitudesSrv.InsertRegistroActividadEquipos(data).toPromise();
      if (response.isSuccess) {
        this.snackbarService.open('Registro guardado correctamente.', 'Correcto', 'success');
        return true;
      } else {
        this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
        return false;
      }
    } catch (error) {
      this.snackbarService.open('Error de conexión, por favor intenta más tarde', 'Error', 'error');
      console.error(error);
      return false;
    }
  }

  async guardarRegistroPersonal(data: any): Promise<boolean> {
    try {
      const response: any = await this.solicitudesSrv.InsertActividadPersonalSolicitud(data).toPromise();
      if (response.isSuccess) {
        this.snackbarService.open('Registro guardado correctamente.', 'Correcto', 'success');
        return true;
      } else {
        this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
        return false;
      }
    } catch (error) {
      this.snackbarService.open('Error de conexión, por favor intenta más tarde', 'Error', 'error');
      console.error(error);
      return false;
    }
  }

  handleFileChange(base64File: string, namefile = '') {
    if (base64File == 'archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File = '';
    } else {
      if (namefile == 'Ficha_tecnica') {
        this.Ficha_tecnica = base64File;
        this.formActividadPersonal.patchValue({
          ficha_tecnica: base64File
        });
      } else if (namefile == 'Carta_Proveedor_Software') {
        this.Carta_Proveedor_Software = base64File;
        this.formActividadPersonal.patchValue({
          carta_proveedor: base64File
        });
      } else if (namefile == "soporte_acdemico") {
        this.formActividadPersonal1.patchValue({
          soporte_acdemico: base64File
        });
      } else if (namefile == "soporte_experiencia") {
        this.formActividadPersonal1.patchValue({
          soporte_experiencia: base64File
        });
      } else if (namefile == "soporte_curso") {
        this.formActividadPersonal1.patchValue({
          soporte_curso: base64File
        });
      }
    }
  }

  atras() {
    this.contador = 0;
  }

  siguiente() {
    this.GuardarPaso();
  }
}
