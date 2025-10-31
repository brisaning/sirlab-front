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
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { NavigationService } from 'src/app/services/parameters/navigation-service.service';

@Component({
  selector: 'app-parameters-components',
  templateUrl: './parameters-components.component.html',
  styleUrls: ['./parameters-components.component.scss'],
})
export class ParametersComponentsComponent {
  parametersForm: FormGroup;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  yourHeaders: any[] = [{ name: 'COMPONENTE', descripcion: 'descripcion' }];
  yourData: any[] = [];
  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2, msg: 'Editar' },
    { icon: 'add_circle', id: 1, msg: 'nuevo párametro' },
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  idParametro = '';
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  action = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;
  idMatriz = '';
  idParametroMatriz: string | null = '';
  oldRoute = '';

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private store: Store,
    private snackbarService: SnackbarService,
    private navigationService: NavigationService
  ) {
    let navigation = this.router.getCurrentNavigation();
    this.oldRoute = navigation?.previousNavigation?.finalUrl?.toString() || '';

    this.parametersForm = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
      id: ['', [Validators.nullValidator]]
    });
    
    this.routeActive.paramMap.subscribe((params) => {
      this.idParametroMatriz = params.get('idParametroMatriz');
      if (this.idParametroMatriz) {
        this.idMatriz = this.idParametroMatriz;
      }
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

  ngOnInit() {
    this.idParametro = this.routeActive.snapshot.params['idParametro'];

    this.navigationService.updateBreadcrumbs(
      'admin/parametros-componentes',
      this.routeActive.snapshot.params
    );

    if (this.idParametro == '1') {
      this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }

    this.getAllActividad(this.idMatriz);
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
    this.nameUser = this.isAuthenticated?.result?.nombres + ' ' + this.isAuthenticated?.result?.apellidos;
  }

  getAllActividad(idMatriz: string | null) {
    this.parametersService
      .getComponentesPorMatriz(parseInt(this.idParametro), idMatriz)
      .subscribe((data) => {
        if (data) {
          this.yourData = data;
          this.dataStatic = data;
          this.isLoading = true;
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });
  }

  onSearch() {
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())

    );
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  createComponent() {
    this.parametersForm.reset();
    this.action = 'Crear';
    this.parametersForm.patchValue({
      id: 0
    });
    this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
  }

  onSave() {
    const data = {
      idComponente: this.parametersForm.value.id,
      idMatriz: this.idMatriz,
      acreditacionAutorizacion: parseInt(this.idParametro),
      descripcion: this.parametersForm.value.descripcion,
      fechaCreacion: new Date(),
      usuarioCreacion: this.rolUser + '-' + this.nameUser,
      usuarioModificacion: this.rolUser + '-' + this.nameUser,
      fechaModificacion: new Date(),
    };

    if (this.parametersForm.valid) {
      if (this.action == 'Crear') {
        this.parametersService
          .InsertComponente(data)
          .subscribe(
            (response) => {
              if (response.isSuccess) {
                this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
                this.getAllActividad(this.idMatriz);
              } else {
                this.snackbarService.open(response.messages, 'Error', 'error');
              }
            },
            (error) => {
              this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
            }
          );
      } else if (this.action == 'Editar') {
        this.parametersService.EditComponente(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
              this.getAllActividad(this.idMatriz);
            } else {
              this.snackbarService.open(response.messages, 'Error', 'error');
            }
          },
          (error) => {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        );
      }

      this.parametersForm.reset();
      this.matDialogRef.close();
    }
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
    });
  }

  handleAction(actionElement: any) {
    if (Action.create === actionElement.action) {
      if (this.idParametro == '1') {
        this.router.navigate([
          `/admin/parametros-actividades/${this.idParametro}/${this.idMatriz}/${actionElement.element.idComponente}`,
        ]);
      } else if (this.idParametro == '2') {
        this.router.navigate([
          `/admin/parametros-actividades-autorizacion/${this.idParametro}/${this.idMatriz}/${actionElement.element.idComponente}`,
        ]);
      }

    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
        id: actionElement.element.idComponente
      });
      this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
    }
  }
}
