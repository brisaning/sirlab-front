import { ChangeDetectorRef, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { authsState } from 'src/app/state/auth/auth.state';
import { Actividades, Equipos, Item, actionTable, headerTable } from 'src/app/core/models/general.model';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from '../../../../core/const/action';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Store } from '@ngxs/store';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { take } from 'rxjs';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'app-informacion-actividades',
  templateUrl: './informacion-actividades.component.html',
  styleUrls: ['./informacion-actividades.component.scss']
})
export class InformacionActividadesComponent implements OnInit {
  @Input()
  idSolicitud!: string;

  contador = 0;

  @ViewChild('createTalentoH', { static: true })
  createTalentoHumanoTemplate!: TemplateRef<any>;

  @ViewChild('deleteTalentoH', { static: true })
  deleteHumanoTemplate!: TemplateRef<any>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;
  
  dataVariables: any[] = [];
  dataPersonal: any[] = [];

  headersActividadesPersonal: headerTable[] = [
    { name: 'Actividad', descripcion: 'matrizDescripcion' },
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'Número Identificación Autorizado', descripcion: 'numeroIdentificacion' },
    { name: 'Cargo', descripcion: 'cargo' },
    { name: 'Experiencia', descripcion: 'experiencia' },
    { name: 'Formación Académica', descripcion: 'IdFormacionAcademica' },
    { name: 'Curso Relacionado', descripcion: 'cursoRelacionado' },
  ];
  

  data: any[] = [];
  tipoActividadOrg = 0;
  actions: actionTable[] =
  [
    { icon: 'visibility', id: 4, msg: 'Ver'},
    { icon: 'edit', id: 2, msg: 'Editar'},
    { icon: 'delete', id: 3, msg: 'Eliminar' },
  ];
  name: string = '';
  descr: string = '';
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser= '';
  IdUsuario = '';
  actividad = '';
  elementSelect:any = {};
  formActividadPersonal: FormGroup;
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;
  mostarFormActiPersonal = false;
  typeActividad: Actividades[] = [];
  typeEquipo: Equipos[] = [];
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

  selectOption = [
    {
      id: 1,
      name: 'Si',
    },
    {
      id: 2,
      name: 'No',
    },
  ];

  inclusionAct = '';
  origen:any;

  @Input()
  tipoSolicitud!: number;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private store: Store,
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private parametersService: ParametersService
  ) {
    this.formActividadPersonal = this.fb.group({
      actividad: ['', [Validators.required]],
      actividadName: ['', [Validators.required]],
      nombres: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      numeroIdentificacion: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(10), Validators.pattern('^[0-9]*$'),]],
      cargo: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      experiencia:  ['', [  Validators.required,  Validators.minLength(1), Validators.maxLength(50)]],
      formacionAcademica: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      cursoRelacionado:  ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50)]],
      soporte_acdemico: ['', [Validators.required]],
      soporte_experiencia: ['', [Validators.required]],
      soporte_curso: ['', [Validators.required]],
    });
    this.getUserData();
    this.getAllActividad();
  }

  async ngOnInit() {
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.tipoActividadOrg = this.solicitudesSrv.getTipotipoOrganismo();
    this.mostarFormActiPersonal = this.tipoActividadOrg==1 ? true: false;
    await this.getAlcanceAutorizacion(); 
  }

  async getAlcanceAutorizacion() {
  try {
    const response = await firstValueFrom(
      this.solicitudesSrv.getAlcanceAutorizacion(parseInt(this.idSolicitud))
    );

    if (response) {
      this.data = response.actividadPersonal.map((p: any) => ({
        matrizDescripcion: p.nombreActividad,
        nombre: p.nombres,
        identificacion: p.identificacion,
        cargo: p.cargo,
        experiencia: p.experiencia,
        formacionAcademica: p.formacionAcademica,
        documentacion: p.curso
      }));

      this.tableComp.cargeData();
    }
  } catch (error) {
    console.error('Error getting alcance autorizacion:', error);
    // Optional: handle error (e.g., show a message)
  }
}

    getAllActividad() {
    this.parametersService.getAllActividadbyTipo(2).subscribe((data) => {
      if (data) {
        this.typeActividad = data; 
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
      this.getAllClaseEquipo();
    });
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
    }
    });
  } 

  changeSelet(value:any, elementSelec:string){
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
     this.elementSelect= actionElement.element;
    if (Action.read === actionElement.action) {
      this.name = 'Talento Humano';
      this.descr = `
        Actividad: ${actionElement.element.matrizDescripcion} |
        Nombre: ${actionElement.element.nombre} |
        Identificación: ${actionElement.element.identificacion} |
        Cargo: ${actionElement.element.cargo} |
        Experiencia: ${actionElement.element.experiencia} |
        Formación Académica: ${actionElement.element.formacionAcademica} |
        Curso Relacionado: ${actionElement.element.documentacion}
      `;
      this.openDialogCustom(this.name, this.descr);
      this.actividad=='ver';
    }  else if (Action.update === actionElement.action) {
      const fechaSeleccionada = new Date(actionElement.element.fechaConFormato);
      this.formActividadPersonal.patchValue({
        nombre: actionElement.element.nombre,
        cargo: actionElement.element.nombre,
        fechaAutorizacion: fechaSeleccionada
      });
      this.actividad='editar';
    this.openDialogWithTemplate(this.createTalentoHumanoTemplate, '500px', '600px');

    }  else if (Action.delete === actionElement.action) {
      this.actividad='eliminar';
        this.openDialogWithTemplate(this.deleteHumanoTemplate, '300px', '600px');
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

  showformActividadPersonal(){
    this.formActividadPersonal.reset();
    this.actividad='crear';
    this.openDialogWithTemplate(this.createTalentoHumanoTemplate, '500px', '600px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  async guardarRegistroPersonal(data: any): Promise<boolean> {
    try {
      const response: any = await this.solicitudesSrv.InsertActividadPersonalSolicitud(data).toPromise();
      if (response.isSuccess) {
        this.snackbarService.open('Registro guardado correctamente.', 'Correcto', 'success');
        return true;
      } else {
        this.snackbarService.open('Error al guardar.', 'Error', 'error');
        return false;
      }
    } catch (error) {
      this.snackbarService.open('Error de conexión.', 'Error', 'error');
      return false;
    }
  }


  async addActividadPersonal() {
    if (!this.formActividadPersonal.valid) return;

    const fechaFormateada = this.formatFecha();
    const showFecha = fechaFormateada.split('T')[0];
    

    let info = {
      nombres: this.formActividadPersonal.value.nombres,
      numeroIdentificacion: this.formActividadPersonal.value.numeroIdentificacion,
      cargo: this.formActividadPersonal.value.cargo,
      experiencia: this.formActividadPersonal.value.experiencia,
      IdFormacionAcademica: this.formActividadPersonal.value.formacionAcademica,
      cursoRelacionado: this.formActividadPersonal.value.cursoRelacionado,
      soporteAcademico: this.formActividadPersonal.value.soporte_acdemico,
      soporteExperiencia: this.formActividadPersonal.value.soporte_experiencia,
      soporteCurso: this.formActividadPersonal.value.soporte_curso,
      usuarioCreacion: this.IdUsuario.toString(),
      usuarioModificacion: this.IdUsuario.toString(),
      idSolicitud: this.idSolicitud,
      idActividad: this.formActividadPersonal.value.actividad,
      ActividadPersonal: true,

        // campos extra para visualización (el back los ignora)
      actividad: this.typeActividad.find(a => a.idActividad === this.formActividadPersonal.value.actividad)?.descripcion || '',
      formacionAcademica: this.formacionAcademica.find(f => f.id === this.formActividadPersonal.value.formacionAcademica)?.descripcion || '',
    };

    let serviceAnswer = await this.guardarRegistroPersonal(info);

    if (this.actividad === 'editar' && serviceAnswer) {
      let index = this.data.findIndex(d => d === this.elementSelect);
      this.data[index] = info;
    } else if (this.actividad === 'crear' && serviceAnswer) {
      this.data.push(info);
    }

    this.cdr.detectChanges();
    this.tableComp.cargeData();
    this.closeDialog();
  }

  formatFecha(){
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

  eliminarTalentoHumano() {
    let index =  this.elementSelect.index - 1;
    this.data.splice(index, 1);
    this.cdr.detectChanges();
    this.tableComp.cargeData();

    this.closeDialog();

  }

  getUserData(){
    this.IdUsuario = this.isAuthenticated?.result?.idUser;
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    this.solicitudesSrv
      .getIdentificacionOrganismoSolicitud(4, isSol, 1)
      .subscribe((data: any) => {
        if (data !== undefined) {

        } else {

        }
      });
  }

  arrPersonal: any = [];
  createArrPersonalData() {
    this.arrPersonal = this.data.map((element) => {
      return {
        idPersonal: 0,
        idSolicitud:  this.idSolicitud,
        cargoAutorizado: element.cargo,
        fechaAutorizacion: element.fechaConFormato,
        nombre: element.nombre,
        usuarioCreacion: this.IdUsuario.toString(),
        usuarioModificacion: this.IdUsuario.toString(),
        isSuccess: true,
        message: "string"
      };
    });
  }

  // Primeros botones 
  clickAtras1() {
    this.solicitudesSrv.setCurrentStep(3);
  }

  async clickSiguiente1() {
    console.log('Valor de inclusionAct:', this.inclusionAct); // Log para depuración

    if (this.inclusionAct == '') {
        this.snackbarService.open('Por favor selecciona una opción para continuar', 'Advertencia', 'warning'); 
    } else if (this.inclusionAct == 'Si') {
        this.mostarFormActiPersonal = true;
        console.log('mostarFormActiPersonal:', this.mostarFormActiPersonal); // Log para depuración
    } else if (this.inclusionAct == 'No') {
      this.solicitudesSrv.setCurrentStep(5);
    }
    await this.GuardarPaso1();
  }

  // Segundos botones
  
  clickAtras2() {
    this.solicitudesSrv.getCurrentStep().pipe(
      take(1)
    ).subscribe(currentStep => {
      this.solicitudesSrv.setCurrentStep(currentStep - 1);
    });
  }

  clickSiguiente2() {
    if (this.data.length > 0) {
        this.contador = 1;
    } else {
        this.snackbarService.open('Ingresa por lo menos una actividad - equipo.', 'Error', 'error');
    }
    this.GuardarPaso2();
}

async GuardarPaso1() {
  this.createArrPersonalData();
  const fechaActual = new Date();
  const fechaFormateada = fechaActual.toISOString(); // Not used, you can remove it if unnecessary

  const data = {
    personal: this.arrPersonal,
    usuarioCreacion: this.IdUsuario.toString(),
    usuarioModificacion: this.IdUsuario.toString()
  };

  try {
    const response: any = await firstValueFrom(
      this.solicitudesSrv.InsertTalentoHumanoSolicitud(data)
    );

    if (response.isSuccess) {
      alert('Datos guardados exitosamente');
      this.solicitudesSrv.setbtnFInalPaso1(true);
      this.solicitudesSrv.setFormValidity(true);
    } else {
      // TODO: REVISAR ESTOS ERRORES 
      //this.snackbarService.open('Ha ocurrido un error2: ' + response.messages, 'Error', 'error');
    }
  } catch (err: any) {
    console.error('Error al guardar los datos:', err);
    // TODO: REVISAR ESTOS ERRORES
    //this.snackbarService.open('Ha ocurrido un error3: ' + err.message, 'Error', 'error');
  }
}

// Método de guardado para clickSiguiente2
GuardarPaso2() {
    if (this.contador == 0 && this.data.length > 0) {
        this.snackbarService.open('Correcto', 'Correcto', 'success');
        this.contador = 1;
    } else {
        const fechaActual = new Date();
        const fechaFormateada = fechaActual.toISOString();
        this.solicitudesSrv.setCurrentStep(5);
    }
}

  handleFileChange(base64File: string, namefile = '') {
    if (base64File =='archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File ='';
    } else {
      if (namefile == 'soporteAcademico') {
        this.formActividadPersonal.patchValue({
          soporte_acdemico: base64File
        });
      } else if (namefile == 'soporteExperiencia') {
        this.formActividadPersonal.patchValue({
          soporte_experiencia: base64File
        });
      }
      if (namefile == 'soporteCurso') {
        this.formActividadPersonal.patchValue({
          soporte_curso: base64File
        });
      }
    }  
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

  atras(){
    this.contador = 0;
  }

  siguiente(){
    this.GuardarPaso2();
  } 

}
