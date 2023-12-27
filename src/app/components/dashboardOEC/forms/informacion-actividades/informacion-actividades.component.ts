import { ChangeDetectorRef, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { authsState } from 'src/app/state/auth/auth.state';
import { Actividades, Item, actionTable, headerTable } from 'src/app/core/models/general.model';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from '../../../../core/const/action';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Store } from '@ngxs/store';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-informacion-actividades',
  templateUrl: './informacion-actividades.component.html',
  styleUrls: ['./informacion-actividades.component.scss']
})
export class InformacionActividadesComponent implements OnInit {
  @Input()
  idSolicitud!: string;

  @ViewChild('createTalentoH', { static: true })
  createTalentoHumanoTemplate!: TemplateRef<any>;

  @ViewChild('deleteTalentoH', { static: true })
  deleteHumanoTemplate!: TemplateRef<any>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  header: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombre' },
    { name: 'Cargo autorizado', descripcion: 'cargo' },
    { name: 'Fecha autorización', descripcion: 'fecha' }
  ];

  data: any[] = [];

  actions: actionTable[] =
  [
    { icon: 'visibility', id: 4 },
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
  ];
  name: string = '';
  descr: string = '';
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser= '';
  nameUser = '';
  actividad = '';
  elementSelect:any = {};
  formActividadPersonal: FormGroup;
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  soporteAcademico = '';
  soporteExperiencia = '';
  soporteCurso = '';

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
  @Input()
  tipoSolicitud!: number;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private store: Store,
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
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
  }

  ngOnInit(): void {

    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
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


  addTalentoHumano(){

    if (this.formActividadPersonal.valid) {
      const fechaFormateada = this.formatFecha();
      const showFechaAux = fechaFormateada.split('T');
      const showFecha = showFechaAux[0];

    const index = this.data.length + 1;

      const info = {
        nombre: this.formActividadPersonal.value.nombre,
        cargo: this.formActividadPersonal.value.cargo,
        fecha: showFecha,
        fechaConFormato : fechaFormateada,
        fechaSinformato: this.formActividadPersonal.value.fechaAutorizacion,
        index: index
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

    let rols = this.isAuthenticated.result?.rols;
    if (rols) {
      const adminObjects = rols.filter(
        (rol: { descripcion: string | string[] }) =>
          rol.descripcion.includes('Administrador')
      );

      if (adminObjects.length > 0) {
        this.rolUser = 'Administrador';
      }
    }
    this.nameUser = this.isAuthenticated?.result?.nombres + ' ' + this.isAuthenticated?.result?.apellidos;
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
        usuarioCreacion: this.rolUser + '-' + this.nameUser,
        usuarioModificacion:this.rolUser + '-' + this.nameUser,
        isSuccess: true,
        message: "string"
      };
    });
  }

  GuardarPaso(){
    this.createArrPersonalData();
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    if (this.data.length>0) {
      let data = {
        personal: this.arrPersonal,
        "usuarioCreacion":  this.rolUser + '-' + this.nameUser,
        "usuarioModificacion":  this.rolUser + '-' + this.nameUser
      }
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

  handleFileChange(base64File: string, namefile = '') {
    // Manejar el archivo en base64, por ejemplo, enviarlo al servidor
    //console.log('Archivo en base64:', base64File);

    if (namefile == 'soporteAcademico') {
      this.soporteAcademico = base64File;
    } else if (namefile == 'soporteExperiencia') {
      this.soporteExperiencia = base64File;
    }
    if (namefile == 'soporteCurso') {
      this.soporteCurso = base64File;
    }
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

}
