import { ChangeDetectorRef, Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { authsState } from 'src/app/state/auth/auth.state';
import { actionTable, headerTable } from 'src/app/core/models/general.model';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { Action } from '../../../../core/const/action';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Store } from '@ngxs/store';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { ActivatedRoute } from '@angular/router';
import { DateAdapter } from '@angular/material/core';

@Component({
  selector: 'app-talento-humano',
  templateUrl: './talento-humano.component.html',
  styleUrls: ['./talento-humano.component.scss']
})
export class TalentoHumanoComponent implements OnInit {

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
    { name: 'Cargo autorizado', descripcion: 'cargoAutorizado' },
    { name: 'Fecha autorización', descripcion: 'fechaAutorizacion' }
  ];

  data: any[] = [];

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
  formTalentoHumano: FormGroup;
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  @Input()
  tipoSolicitud!: number;

  public idTalento: number = 0;

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private store: Store,
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute,
    private dateAdapter: DateAdapter<Date>,
  ) {
    this.formTalentoHumano = this.fb.group({
      nombre: ['', [  Validators.required,  Validators.minLength(6), Validators.maxLength(50) ]],
      cargo:  ['', [  Validators.required,  Validators.minLength(6), Validators.maxLength(50)]],
      fechaAutorizacion : ['', [  Validators.required, ]]
    });
    this.getUserData();

    this.dateAdapter.setLocale('en-GB');
  }

  origen:any;
  ngOnInit(): void {
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.getDataSolicitud();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen= params.get('origen');
      if (this.origen == 'verSolicitud') {
      }
    });
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 6) {
        this.solicitudesSrv.setStepFinish(6);
      }
    });
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    console.log(isSol);
    this.solicitudesSrv
      .ObtenerPersonal(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.data = data.result;
        } else {

        }
      });
  }

  handleAction(actionElement: any) {
    console.log(actionElement.element);
     this.elementSelect= actionElement.element;
     this.idTalento = this.elementSelect.index;
    if (Action.read === actionElement.action) {
      this.name = 'Talento Humano';
      this.descr = 'Nombre: ' + actionElement.element.nombre + 'Cargo: ' +  actionElement.element.cargoAutorizado + 'Fecha autorización: ' + actionElement.element.fechaSinformato;
      this.openDialogCustom(this.name, this.descr);
      this.actividad=='ver';
    }  else if (Action.update === actionElement.action) {
      const fechaSeleccionada = new Date(actionElement.element.fechaConFormato.replace("Z", ""));
      this.formTalentoHumano.patchValue({
        nombre: actionElement.element.nombre,
        cargo: actionElement.element.cargoAutorizado,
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

  showFormTalentoHumano(){
    this.formTalentoHumano.reset();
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

    if (this.formTalentoHumano.valid) {
      const fechaFormateada = this.formatFecha();
      const showFechaAux = fechaFormateada.split('T');
      const showFecha = showFechaAux[0];

      let index = this.data.length == 0 ? 0 : this.data.length;
      const existId = this.data.some((x) => x.index == index);
      if (existId) {
        index += 1;
      }

      const info = {
        nombre: this.formTalentoHumano.value.nombre,
        cargoAutorizado: this.formTalentoHumano.value.cargo,
        fecha: showFecha,
        fechaConFormato: fechaFormateada,
        fechaSinformato: this.formTalentoHumano.value.fechaAutorizacion,
        index: index,
        fechaAutorizacion: fechaFormateada
      }

      console.log(this.actividad, info);
      if (this.actividad == 'crear') {
        this.data.push(info);
      } else if(this.actividad == 'editar') {
        info.index = this.idTalento;
        this.data[this.idTalento] = info;
      }

      this.cdr.detectChanges();
      this.tableComp.cargeData();
      this.closeDialog();
    }

  }


  formatFecha(){
    const fechaSeleccionada = this.formTalentoHumano.value.fechaAutorizacion;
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

  arrPersonal: any = [];
  createArrPersonalData() {
    this.arrPersonal = this.data.map((element) => {
      return {
        idPersonal: 0,
        idSolicitud:  this.idSolicitud,
        cargoAutorizado: element.cargoAutorizado  ,
        fechaAutorizacion: element.fechaConFormato,
        nombre: element.nombre,
        usuarioCreacion: this.IdUsuario.toString(),
        usuarioModificacion: this.IdUsuario.toString(),
        isSuccess: true,
        message: "string"
      };
    });
  }

  GuardarTalentoHumano(){
    this.createArrPersonalData();
    const fechaActual = new Date();
    const fechaFormateada = fechaActual.toISOString();
    if (this.data.length>0) {
      let data = {
        personal: this.arrPersonal,
        "usuarioCreacion": this.IdUsuario.toString(),
        "usuarioModificacion": this.IdUsuario.toString()
      }
      this.solicitudesSrv
        .InsertTalentoHumanoSolicitud(data)
        .subscribe((data: any) => {
          console.log(data);
          if (data.isSuccess) {
            this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
            this.solicitudesSrv.setCurrentStep(7);
          } else {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        });
    } else {
      this.snackbarService.open('Por favor selecciona por lo menos un personal de talento humano.', 'Error', 'error');
    }

  }

  atras(){
    this.solicitudesSrv.setCurrentStep(5);
  }

  siguiente(){
    this.GuardarTalentoHumano();
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

}
