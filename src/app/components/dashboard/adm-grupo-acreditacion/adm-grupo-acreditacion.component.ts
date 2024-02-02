import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { Action } from 'src/app/core/const/action';
import { MatDatepicker, MatDatepickerInputEvent } from '@angular/material/datepicker';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { Estudios, Expertos, Matriz, Variables } from 'src/app/models/expertos';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';
import { FormControl } from '@angular/forms';
import * as moment from 'moment';


const ELEMENT_DATA_EXPERTOS: Expertos[] = [];
const ELEMENT_DATA_VARIABLES: Variables[] = [];
const ELEMENT_DATA_ESTUDIOS: Estudios[] = [];

@Component({
  selector: 'app-adm-grupo-acreditacion',
  templateUrl: './adm-grupo-acreditacion.component.html',
  styleUrls: ['./adm-grupo-acreditacion.component.scss']
})
export class AdmGrupoAcreditacionComponent {
  date = new FormControl(moment());
  idMatriz = 0;

  searchTerm = '';
  isLoading: boolean = false;
  accion = '';

  idExperto: number = 0;
  nombre: string = '';
  apellido: string = '';
  direccion: string = '';
  telefono: string = '';
  idcargo: number = 0;
  activo: number = 0;
  contrato: string = '';
  fContrato!: any;
  titulo: string = '';
  anio: number = 0;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('modal', { static: true })
  modalTemplate!: TemplateRef<any>;

  @ViewChild('modalVerAcreditado', { static: true })
  modalVerAcreditadoTemplate!: TemplateRef<any>;

  @ViewChild('modalAddPerfil', { static: true })
  modalAddPerfilTemplate!: TemplateRef<any>;

  @ViewChild('modalAddCapacidades', { static: true })
  modalAddCapacidadesTemplate!: TemplateRef<any>;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  messageGeneral!: string;
  action!: string;
  panelClass!: string;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  headers: headerTable[] = [
    { name: 'NO. CONTRATO', descripcion: 'contrato' },
    { name: 'FECHA INICIO', descripcion: 'fContrato' },
    { name: 'NOMBRES', descripcion: 'nombre' },
    { name: 'APELLIDOS', descripcion: 'apellido' }
  ];

  headersPerfilProf: headerTable[] = [
    { name: 'TITULO', descripcion: 'titulo' },
    { name: 'AÑO', descripcion: 'año' }
  ];

  headersCapacidades: headerTable[] = [
    { name: 'MATRIZ', descripcion: 'matriz' },
    { name: 'VARIABLE', descripcion: 'variables' }
  ];

  actions: actionTable[] = [{ icon: 'visibility', id: 10 }, { icon: 'edit', id: 2 }, { icon: 'lock', id: 5 }];

  actionsPerfilProf: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'delete', id: 3 }];

  actionsCapacidades: actionTable[] = [{ icon: 'edit', id: 2 }, { icon: 'lock', id: 5 }];

  expertos = ELEMENT_DATA_EXPERTOS;
  dataStatic = ELEMENT_DATA_EXPERTOS;
  variables = ELEMENT_DATA_VARIABLES;
  estudios = ELEMENT_DATA_ESTUDIOS;

  option_matriz: Matriz[] = [];

  constructor(
    private dialogService: DialogService,
    private parameterService: ParametersService,
    private cdr: ChangeDetectorRef
  ) {
  }

  ngOnInit() {
    this.getAllExpertos();
  }

  onSearch() {
    this.expertos = this.dataStatic.filter(
      (item: any) =>
        item.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.apellido.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.contrato.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.fContrato.includes(this.searchTerm)
    );
  }

  getAllExpertos() {
    this.parameterService
      .getAllExpertos()
      .subscribe((response: any) => {
        if (response) {
          this.expertos = response;
          this.dataStatic = response;
        }
      });
  }

  GetAllMatriz() {
    this.parameterService
      .GetAllMatriz()
      .subscribe((response: any) => {
        if (response) {
          this.option_matriz = response.result;
        }
      });
  }

  GetVariableByMatrizExperto() {
    this.parameterService
      .GetVariableByMatrizExperto(this.idMatriz, this.idExperto)
      .subscribe((response: any) => {
        if (response) {
          this.variables = response.result;
        }
      });
  }

  activaInactivaExperto(idExperto: number, valor: number) {
    this.parameterService
      .activaInactivaExperto(idExperto, valor)
      .subscribe((response: any) => {
        if (response) {
          if (valor == 0) {
            this.showMsg('Experto desactivado exitosamente', 'info', 'info');
          }
          if (valor == 1) {
            this.showMsg('Experto activado exitosamente', 'info', 'info');
          }
          this.expertos = [];
          this.getAllExpertos();
        }
      });
  }

  getAllExpertoVariableEstudioById(idExperto: number) {
    this.parameterService
      .getAllExpertoVariableEstudioById(idExperto)
      .subscribe((response: any) => {
        if (response) {
          console.log(response);
          this.idExperto = response.experto.idExpertos;
          this.nombre = response.experto.nombre;
          this.apellido = response.experto.apellido;
          this.contrato = response.experto.contrato;
          this.variables = response.variables;
          this.estudios = response.estudios;
        }
      });
  }

  addPerfilProf() {
    const perfilProf = {
      idExpertoEstudios: 0,
      idExperto: this.idExperto,
      titulo: this.titulo,
      año: this.anio,
      caminoPdf: ''
    }
    this.estudios.push(perfilProf);
  }

  setMonthAndYear(normalizedMonthAndYear: moment.Moment, datepicker: MatDatepicker<moment.Moment>) {
    const ctrlValue = this.date.value ?? moment();
    ctrlValue.month(normalizedMonthAndYear.month());
    ctrlValue.year(normalizedMonthAndYear.year());
    this.anio = normalizedMonthAndYear.year();
    this.date.setValue(ctrlValue);
    datepicker.close();
  }

  // Método para guardar datos al servidor
  insertExperto(accion: string) {
    const fechaContrato = this.fContrato.toISOString();
    const datos = {
      experto: {
        idExpertos: this.idExperto,
        nombre: this.nombre,
        apellido: this.apellido,
        direccion: this.direccion,
        telefono: this.telefono,
        idcargo: this.idcargo,
        activo: this.activo,
        contrato: this.contrato,
        fContrato: fechaContrato,
      },
      variables: this.variables,
      estudios: this.estudios,
      isSuccess: true,
      message: ''
    };

    if (accion === 'add') {
      this.parameterService.insertExperto(datos).subscribe(
        (respuesta: any) => {
          if (respuesta.messages = 'Proceso realizado éxitosamente.') {
            this.showMsg(respuesta.messages, 'info', 'info');
          } else {
            this.showMsg(respuesta.messages, 'info', 'info');
          }
        },
        (error) => {
          console.error('Error en la solicitud POST', error);
        }
      );
    }

    if (accion === 'edit') {
      this.parameterService.editExpertoVariable(datos).subscribe(
        (respuesta: any) => {
          if (respuesta.messages = 'Proceso realizado éxitosamente.') {
            this.showMsg(respuesta.messages, 'info', 'info');
          } else {
            this.showMsg(respuesta.messages, 'info', 'info');
          }
        },
        (error) => {
          console.error('Error en la solicitud POST', error);
        }
      );
    }
    this.resetData();
  }

  resetData() {
    this.nombre = '';
    this.apellido = '';
    this.direccion = '';
    this.telefono = '';
    this.contrato = '';
    this.fContrato = '';
    this.estudios = [];
    this.variables = [];
  }


  showMsg(message: string, action: string, panelClass: string) {
    this.messageGeneral = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }

  handleAction(event: any) {
  }

  addEvent(event: MatDatepickerInputEvent<Date>) {
    console.log(event);
  }

  openModalAddAc(accion: string, idExperto: number = 0) {
    this.accion = accion;
    if (accion === 'edit') {
      this.getAllExpertoVariableEstudioById(idExperto);
    }
    this.openDialogWithTemplate(this.modalTemplate, '1260px', '756px');
  }

  openModalVerAc(idExperto: number) {
    this.getAllExpertoVariableEstudioById(idExperto);
    this.openDialogWithTemplate(this.modalVerAcreditadoTemplate, '1260px', '756px');
  }

  openModalAddPerfil() {
    this.openDialogWithTemplate(this.modalAddPerfilTemplate, '513px', '560px');
  }

  openModalAddCapacidades() {
    this.GetAllMatriz();
    this.openDialogWithTemplate(this.modalAddCapacidadesTemplate, '690px', '573px');
  }

  getMatrizExperto() {
    this.GetVariableByMatrizExperto();
  }

  resetSearch() {
    this.searchTerm = '';
    this.expertos = this.dataStatic;
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '424px',
    width = '504px'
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
}
