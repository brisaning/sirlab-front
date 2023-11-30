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

import { FiltersComponent } from 'src/app/shared/filters/filters.component';

@Component({
  selector: 'app-parameters-all',
  templateUrl: './parameters-all.component.html',
  styleUrls: ['./parameters-all.component.scss'],
})
export class ParametersAllComponent {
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
  yourData: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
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

  options_matriz: any[] = [];
  options_componente: any[] = [];
  options_actividad: any[] = [];
  options_tecnica: any[] = [];
  options_grupo: any[] = [];
  options_variable: any[] = [];
  options_metodo: any[] = [];

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private store: Store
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
    this.description = this.routeActive.snapshot.params['nameParametro'];
    this.routeActive.paramMap.subscribe((params) => {
      const idParametroMatriz = params.get('idParametroMatriz');
      this.idParametroMatriz = idParametroMatriz ? idParametroMatriz : '';
      const idComponente = params.get('idParametroComponente');
      this.idComponente = idComponente ? idComponente : '';
      this.GetParametrosAllDetallado();

      this.getAllMatriz();
    });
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
    this.parametersService.GetParametrosAllDetallado().subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.dataStatic = data;
        this.isLoading = true;
      } else {
        alert('Error al realizar la consulta');
      }
    });
  }

  onSearch() {
    //console.log(this.dataStatic);
    this.yourData = this.dataStatic.filter(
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
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  onSave() {
    const data = {
      idMatriz: 0,
      descripcion: this.parametersForm.value.descripcion,
      acreditacionAutorizacion: 1,
      fechaCreacion: new Date(),
      usuarioCreacion: this.rolUser + '-' + this.nameUser,
      usuarioModificacion: this.rolUser + '-' + this.nameUser,
      fechaModificacion: new Date(),
    };

    if (this.parametersForm.valid) {
      if (this.action == 'Crear') {
        this.parametersService.insertMatriz(data).subscribe((data) => {
          if (data) {
            console.log(data);
            alert('Registro creado correctamente');
          } else {
            alert('Ha ocurrido un error, por favor intenta màs tarde');
          }
        });
      } else if (this.action == 'Editar') {
        this.parametersService.editMatriz(data).subscribe((data) => {
          if (data) {
            console.log(data);
            alert('Registro creado correctamente');
          } else {
            alert('Ha ocurrido un error, por favor intenta màs tarde');
          }
        });
      }

      this.parametersForm.reset();
      this.matDialogRef.close();
    }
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
    console.log(actionElement);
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

  delecteComponent() {}

  activeComponent() {}

  getAllMatriz() {
    this.parametersService.getAllMatriz().subscribe((response: any) => {
      if (response.result) {
        this.options_matriz = response.result;
      }
    });
  }

  getComponentesPorMatriz(idMatriz: any) {
    this.parametersService
      .getComponentesPorMatriz(idMatriz)
      .subscribe((response: any) => {
        if (response) {
          this.options_componente = response;
        }
      });
  }

  getActividadPorMatrizComponente(idMatriz: any, idComponente: any) {
    this.parametersService
      .getActividadPorMatrizComponente(idMatriz, idComponente)
      .subscribe((response: any) => {
        if (response) {
          this.options_actividad = response;
        }
      });
  }

  getGrupoPorMatrizComponenteActividad(
    idMatriz: any,
    idComponente: any,
    idActividad: any
  ) {
    this.parametersService
      .getGrupoPorActividadMatrizComponente(idMatriz, idComponente, idActividad)
      .subscribe((response: any) => {
        if (response) {
          this.options_grupo = response;
        }
      });
  }

  getVariablePorGrupo(
    idMatriz: any,
    idComponente: any,
    idActividad: any,
    idGrupo: any
  ) {
    this.parametersService
      .getVariablePorGrupo(idMatriz, idComponente, idActividad, idGrupo)
      .subscribe((response: any) => {
        if (response) {
          this.options_variable = response;
        }
      });
  }

  getTecnicaPorVariable(
    idMatriz: any,
    idComponente: any,
    idActividad: any,
    idGrupo: any,
    idVariable: any
  ) {
    this.parametersService
      .getTecnicaPorVariable(
        idMatriz,
        idComponente,
        idActividad,
        idGrupo,
        idVariable
      )
      .subscribe((response: any) => {
        if (response) {
          this.options_tecnica = response;
        }
      });
  }

  getMetodoPorTecnica(
    idMatriz: any,
    idComponente: any,
    idActividad: any,
    idGrupo: any,
    idVariable: any,
    idTecnica: any
  ) {
    this.parametersService
      .getMetodoPorTecnica(
        idMatriz,
        idComponente,
        idActividad,
        idGrupo,
        idVariable,
        idTecnica
      )
      .subscribe((response: any) => {
        if (response) {
          this.options_metodo = response;
        }
      });
  }

  getParametrosByCriterio(
    idMatriz: any,
    idComponente: any,
    idActividad: any,
    idGrupo: any,
    idVariable: any,
    idTecnica: any,
    idMetodo: any
  ) {
    this.parametersService
      .getParametrosByCriterio(
        idMatriz,
        idComponente,
        idActividad,
        idGrupo,
        idVariable,
        idTecnica,
        idMetodo
      )
      .subscribe((response: any) => {
        if (response) {
          return response;
        }
      });
  }
}
