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
  

  header: headerTable[] = [
    { name: 'actividad', descripcion: 'actividad' },
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'NumeroIdentificacion autorizado', descripcion: 'numeroIdentificacion' },
    { name: 'Cargo', descripcion: 'cargo' },
    { name: 'Experiencia', descripcion: 'experiencia' },
    { name: 'Formacion Academíca', descripcion: 'formacionAcademica' },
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
      actividad: ['', [  Validators.required ]],
      nombres: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      numeroIdentificacion: ['', [Validators.required, Validators.minLength(7), Validators.maxLength(10), Validators.pattern('^[0-9]*$'),]],
      cargo: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      experiencia:  ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50)]],
      formacionAcademica: ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50) ]],
      cursoRelacionado:  ['', [  Validators.required,  Validators.minLength(3), Validators.maxLength(50)]],
      soporte_acdemico: ['', [Validators.required]],
      soporte_experiencia: ['', [Validators.required]],
      soporte_curso: ['', [Validators.required]],
    });
    this.getUserData();
    this.getAllActividad();
  }

  ngOnInit(): void {
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.tipoActividadOrg = this.solicitudesSrv.getTipotipoOrganismo();
    console.log('tipoActividadOrg', this.tipoActividadOrg);
    this.mostarFormActiPersonal = this.tipoActividadOrg==1 ? true: false;
  }

    getAllActividad() {
    this.parametersService.getAllActividad().subscribe((data) => {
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
    console.log(0,value,elementSelec, this.formActividadPersonal );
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
    console.log(actionElement.element);
     this.elementSelect= actionElement.element;
    if (Action.read === actionElement.action) {
      this.name = 'Talento Humano';
      this.descr = 'Nombre: ' + actionElement.element.nombre + 'Cargo: ' +  actionElement.element.cargo + 'Fecha autorización: ' + actionElement.element.fechaSinformato;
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
        //console.log(res);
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
      //  console.log(res);
    });
  }

  addActividadPersonal(){

    console.log(this.formActividadPersonal);
    if (this.formActividadPersonal.valid) {
      const fechaFormateada = this.formatFecha();
      const showFechaAux = fechaFormateada.split('T');
      const showFecha = showFechaAux[0];

    const index = this.data.length + 1;

      const info = {
        actividad: this.formActividadPersonal.value.actividad,
        nombres: this.formActividadPersonal.value.nombres,
        numeroIdentificacion: this.formActividadPersonal.value.numeroIdentificacion,
        cargo : this.formActividadPersonal.value.cargo,
        experiencia: this.formActividadPersonal.value.experiencia,
        formacionAcademica : this.formActividadPersonal.value.formacionAcademica,
        cursoRelacionado: this.formActividadPersonal.value.cursoRelacionado
      }

      console.log(this.actividad, info);
      if (this.actividad == 'crear') {
        this.data.push(info);
      } else if(this.actividad == 'editar') {
        let index =  this.elementSelect.index - 1;
        this.data[index] = info;
      }


      this.cdr.detectChanges();
      this.tableComp.cargeData();
      this.closeDialog();
    }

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
    console.log(isSol);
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
  clickAtras1(){
    this.solicitudesSrv.getCurrentStep().subscribe(currentStep => {
      this.solicitudesSrv.setCurrentStep(3);
    });
  }

  clickSiguiente1() {
    console.log(this.inclusionAct);
    if (this.inclusionAct == '') {
        this.snackbarService.open('Por favor selecciona una opción para continuar', 'Advertencia', 'warning'); 
    } else if (this.inclusionAct == 'Si') {
        this.mostarFormActiPersonal = true;
    } else if (this.inclusionAct == 'No') {
        this.solicitudesSrv.getCurrentStep().subscribe(currentStep => {
            this.solicitudesSrv.setCurrentStep(5);
        });
    }
    this.GuardarPaso1();
}

  // Segundos botones
  
  clickAtras2() {
    this.solicitudesSrv.getCurrentStep().pipe(
      take(1)
    ).subscribe(currentStep => {
      console.log('mmmmmm', currentStep);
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

  GuardarPaso1() {
    this.createArrPersonalData();
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    
    if (this.data.length > 0) {
        let data = {
            personal: this.arrPersonal,
            "usuarioCreacion": this.IdUsuario.toString(),
            "usuarioModificacion": this.IdUsuario.toString()
        };

        this.solicitudesSrv
            .InsertTalentoHumanoSolicitud(data)
            .subscribe((data: any) => {
                console.log(data);
                if (data.isSuccess) {
                    alert('Datos guardados exitosamente');
                    this.solicitudesSrv.setbtnFInalPaso1(true);
                    this.solicitudesSrv.setFormValidity(true);
                } else {
                    this.snackbarService.open('Ha ocurrido un error ' + data.messages, 'Error', 'error');
                }
            });
    } else {
        this.snackbarService.open('Por favor agrega como mínimo un registro', 'Error', 'error');
    }
}

// Método de guardado para clickSiguiente2
GuardarPaso2() {
    debugger;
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
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);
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
