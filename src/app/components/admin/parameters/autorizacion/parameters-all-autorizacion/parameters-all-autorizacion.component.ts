import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../../../services/parameters/parameters.service';
import { Action } from '../../../../../core/const/action';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DataService } from 'src/app/services/common/data.service';
import { FiltersComponent } from 'src/app/shared/filters/filters.component';
import { matrizllenaModel } from 'src/app/core/models/parameters';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-parameters-all-autorizacion',
  templateUrl: './parameters-all-autorizacion.component.html',
  styleUrls: ['./parameters-all-autorizacion.component.scss']
})
export class ParametersAllAutorizacionComponent {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  @ViewChild('eliminar', { static: true })
  eliminarTemplate!: TemplateRef<any>;

  @ViewChild('activate', { static: true })
  activateTemplate!: TemplateRef<any>;

  @ViewChild(FiltersComponent)
  filterComp!: FiltersComponent;

  yourHeaders: any[] = [
    { name: 'Matriz', descripcion: 'matrizDescripcion' },
    { name: 'Componentes', descripcion: 'componenteDescripcion' },
    { name: 'Actividad', descripcion: 'actividadDescripcion' },
    { name: 'Grupo', descripcion: 'grupoDescripcion' },
    { name: 'Variable', descripcion: 'variableDescripcion' },
    { name: 'Técnica', descripcion: 'tecnicaDescripcion' },
    { name: 'Método', descripcion: 'metodoDescripcion' },
  ];
  parameters: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'delete', id: 3, msg: 'Eliminar' },
    { icon: 'lock', id: 5 },
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';

  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  action = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;
  idParametroMatriz = '';
  idComponente = '';
  dataSelect : matrizllenaModel = {
    idActividad: 0,
    idComponente: 0,
    idGrupo: 0,
    idMatriz: 0,
    idMetodo: 0,
    idParametrosAcreditacion: 0,
    idTecnica: 0,
    idVariable: 0
  }
  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private dataService: DataService,
    private store: Store,
    private snackbarService: SnackbarService,
  ) {
    this.parametersForm = this.fb.group({
      matriz: ['', [Validators.required]],
      componente: ['', [Validators.required]],
      actividad: ['', [Validators.required]],
      tecnica: ['', [Validators.required]],
      grupo: ['', [Validators.required]],
      variable: ['', [Validators.required]],
      metodo: ['', [Validators.required]],
    });

    this.getUserData();
  }

  ngOnInit() {
    this.dataService.getSharedData().subscribe((data) => {
      if (!data) {

      } else {
        this.parameters = data;
      }
    });
    this.GetParametrosAllDetallado();
  }

  getUserData() {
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
    this.nameUser =
      this.isAuthenticated?.result?.nombres +
      ' ' +
      this.isAuthenticated?.result?.apellidos;
  }

  GetParametrosAllDetallado() {
    this.isLoading = true;
    this.parametersService.GetParametrosAllDetallado().subscribe((data) => {
      if (data) {
        this.parameters = data;
        this.dataStatic = data;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
    this.isLoading = false;
  }

  onSearch() {
    console.log(this.searchTerm.toLowerCase());
    this.parameters = this.dataStatic.filter(
      (item: any) =>
        item.matrizDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.componenteDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.actividadDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.grupoDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.variableDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.tecnicaDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase()) ||
        item.metodoDescripcion
          .toLowerCase()
          .includes(this.searchTerm.toLowerCase())
    );
 console.log(this.parameters);
    this.tableComp.cargeData();

  }

  clearSearch() {
    this.searchTerm = '';
    this.parameters = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }



  asginarparametro() {
    this.openDialogWithTemplate(this.editTemplate, '70%', '80%');
  }

  createActivity() {
    this.parametersForm.reset();
    this.action = 'Crear';

    this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '600px',
    width = '600px'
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

  handleAction(actionElement: any) {

    if (Action.create === actionElement.action) {
      this.router.navigate([
        `/admin/parametros-grupos/${this.idParametroMatriz}/${this.idComponente}/${actionElement.element.idActividad}`,
      ]);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
      });
      this.openDialogWithTemplate(this.editTemplate, '70%', '80%');
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.eliminarTemplate, '400px', '400px');
    } else if (Action.lock === actionElement.action) {
      this.openDialogWithTemplate(this.activateTemplate, '250px', '400px');
    }
  }

  deleteComponent() {
    this.parametersService.DeleteMatrizllena(this.dataSelect).subscribe((data) => {
      if (data) {
        this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
      } else {
        this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
      }
    });
  }

  activeComponent() {
    this.parametersService.DeleteMatrizllena(this.dataSelect).subscribe((data) => {
      if (data) {
        this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
      } else {
        this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
      }
    });
  }


}
