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
  originalData: any[] = [];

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
      nombre: ['', [  Validators.required,  Validators.minLength(6), Validators.maxLength(60) ]],
      cargo:  ['', [  Validators.required,  Validators.minLength(6), Validators.maxLength(100)]],
      fechaAutorizacion : ['', [  Validators.required, ]]
    });
    this.getUserData();

    this.dateAdapter.setLocale('en-GB');
  }

  origen:any;
  ngOnInit(): void {
    const cachedData = localStorage.getItem('talentoHumanoData');
    if (cachedData) {
      try {
        const parsed = JSON.parse(cachedData);
        this.data = parsed;
        this.tableComp?.cargeData();
      } catch (e) {
        console.warn('Error al cargar talentoHumanoData desde localStorage', e);
        localStorage.removeItem('talentoHumanoData');
        this.getDataSolicitud(); 
      }
    } else {
      this.getDataSolicitud(); 
    }

    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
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
    this.solicitudesSrv
      .ObtenerPersonal(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          this.data = data.result;
          this.originalData = JSON.parse(JSON.stringify(data.result)); 
        } else {

        }
      });
  }

  handleAction(actionElement: any) {
    this.elementSelect = actionElement.element;
    this.idTalento = this.elementSelect.index;
  
    if (Action.read === actionElement.action) {
      let fechaISO = actionElement.element.fechaAutorizacion 
                     || actionElement.element.fechaConFormato 
                     || actionElement.element.fecha;
    
      let fechaFormateada = '';
      if (fechaISO) {
        const fechaObj = new Date(fechaISO);
        const year = fechaObj.getFullYear();
        const month = String(fechaObj.getMonth() + 1).padStart(2, '0');
        const day = String(fechaObj.getDate()).padStart(2, '0');
        fechaFormateada = `${year}-${month}-${day}`;
      } else {
        fechaFormateada = 'Fecha no disponible';
      }
    
      this.name = 'Talento Humano';
      this.descr = 'Nombre: ' + actionElement.element.nombre +
                   ' | Cargo: ' + actionElement.element.cargoAutorizado +
                   ' | Fecha autorización: ' + fechaFormateada;
    
      this.actividad = 'ver';  
      this.openDialogCustom(this.name, this.descr);
    } else if (Action.update === actionElement.action) {
      let fechaSeleccionada: Date;
      if (actionElement.element.fechaConFormato) {
        fechaSeleccionada = new Date(actionElement.element.fechaConFormato.replace("Z", ""));
      } else if (actionElement.element.fechaSinformato) {
        fechaSeleccionada = new Date(actionElement.element.fechaSinformato);
      } else {
        fechaSeleccionada = new Date();
      }
  
      this.formTalentoHumano.patchValue({
        nombre: actionElement.element.nombre,
        cargo: actionElement.element.cargoAutorizado,
        fechaAutorizacion: fechaSeleccionada
      });
      this.actividad = 'editar';
      this.openDialogWithTemplate(this.createTalentoHumanoTemplate, '500px', '600px');
      
    } else if (Action.delete === actionElement.action) {
      this.actividad = 'eliminar';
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

  showFormTalentoHumano(){
    this.formTalentoHumano.reset();
    this.actividad='crear';
    this.openDialogWithTemplate(this.createTalentoHumanoTemplate, '450px', '600px');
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


  addTalentoHumano(){

    if (this.formTalentoHumano.valid) {
      const fechaFormateada = this.formatFecha();
      const showFechaAux = fechaFormateada.split('T');
      const showFecha = showFechaAux[0];

      let index = 0;
      while (this.data.some((x) => x.index === index)) {
        index++;
      }

      const info = {
        nombre: this.formTalentoHumano.value.nombre,
        cargoAutorizado: this.formTalentoHumano.value.cargo,
        fecha: showFecha,
        fechaConFormato: fechaFormateada,
        fechaSinformato: new Date(this.formTalentoHumano.value.fechaAutorizacion),
        index: index,
        fechaAutorizacion: fechaFormateada
      }

      if (this.actividad == 'crear') {
        this.data.push(info);
      } else if(this.actividad == 'editar') {
        info.index = this.idTalento;
        const indexToUpdate = this.data.findIndex((item) => item.index === info.index);
        this.data[indexToUpdate] = info;
      }  

      localStorage.setItem('talentoHumanoData', JSON.stringify(this.data));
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
    const fechaFormateada = `${year}-${formattedMonth}-${formattedDay}`;

   return (fechaFormateada);

  }

  eliminarTalentoHumano() {
    let index = this.idTalento;
    this.data.splice(index, 1);
    localStorage.setItem('talentoHumanoData', JSON.stringify(this.data));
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
      let fechaAutorizacion = '';
      try {
        const fechaValida = new Date(element.fechaSinformato);
        if (!isNaN(fechaValida.getTime())) {
          fechaAutorizacion = fechaValida.toISOString();
        } else {
          throw new Error('Fecha inválida');
        }
      } catch {
        fechaAutorizacion = '';
      }
  
      return {
        idPersonal: 0,
        idSolicitud: this.idSolicitud,
        cargoAutorizado: element.cargoAutorizado,
        fechaAutorizacion: fechaAutorizacion,
        nombre: element.nombre,
        usuarioCreacion: this.IdUsuario.toString(),
        usuarioModificacion: this.IdUsuario.toString(),
        isSuccess: true,
        message: "string"
      };
    });
  }
  

  GuardarTalentoHumano() {
    if (this.data.length === 0) {
      this.snackbarService.open('Por favor selecciona por lo menos un personal de talento humano.', 'Error', 'error');
      return;
    }
  
    const cached = localStorage.getItem('talentoHumanoData');
    const currentData = cached ? JSON.parse(cached) : this.data;
  
    const current = JSON.stringify(currentData);
    const original = JSON.stringify(this.originalData);
  
    if (current === original) {
      this.snackbarService.open('No se detectaron cambios. Registro guardado correctamente.', 'Correcto', 'success');
      this.solicitudesSrv.setCurrentStep(7);
      return;
    }
  
    this.data = currentData;
  
    this.createArrPersonalData();
  
    const data = {
      personal: this.arrPersonal,
      usuarioCreacion: this.IdUsuario.toString(),
      usuarioModificacion: this.IdUsuario.toString()
    };
  
    this.solicitudesSrv
      .InsertTalentoHumanoSolicitud(data)
      .subscribe((data: any) => {
        if (data.isSuccess) {
          this.snackbarService.open('Registro guardado correctamente', 'Correcto', 'success');
          this.solicitudesSrv.setCurrentStep(7);
          localStorage.removeItem('talentoHumanoData');
          this.originalData = JSON.parse(JSON.stringify(this.data)); 
        } else {
          this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
        }
      });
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
