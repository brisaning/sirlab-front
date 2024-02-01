import { ChangeDetectorRef, Component, TemplateRef, ViewChild } from '@angular/core';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { Action } from 'src/app/core/const/action';
import { MatDatepickerInputEvent } from '@angular/material/datepicker';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { Expertos } from 'src/app/models/expertos';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';


const ELEMENT_DATA: Expertos[] = [];

@Component({
  selector: 'app-adm-grupo-acreditacion',
  templateUrl: './adm-grupo-acreditacion.component.html',
  styleUrls: ['./adm-grupo-acreditacion.component.scss']
})
export class AdmGrupoAcreditacionComponent {
  searchTerm = '';
  isLoading: boolean = false;

  idExperto: number = 0;
  nombre: string = '';
  direccion: string = '';
  idcargo: number = 0;
  activo: number = 0;
  contrato: string = '';
  fContrato: string = '';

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
    { name: 'NOMBRE COMPLETO', descripcion: 'nombre' }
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

  table = ELEMENT_DATA;

  variables: any[] = [];
  estudios: any[] = [];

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

  }

  getAllExpertos() {
    this.parameterService
      .getAllExpertos()
      .subscribe((response: any) => {
        if (response) {
          this.table = response;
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
          this.table = [];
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
          this.contrato = response.experto.contrato;
          this.variables = response.variables;
          this.estudios = response.estudios;
        }
      });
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

  openModalAddAc() {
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
    this.openDialogWithTemplate(this.modalAddCapacidadesTemplate, '690px', '573px');
  }

  resetSearch() {
    this.searchTerm = '';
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
