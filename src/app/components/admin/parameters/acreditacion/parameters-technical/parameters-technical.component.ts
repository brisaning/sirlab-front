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
  selector: 'app-parameters-technical',
  templateUrl: './parameters-technical.component.html',
  styleUrls: ['./parameters-technical.component.scss'],
})
export class ParametersTechnicalComponent {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  yourHeaders: any[] = [{ name: 'TÉCNICA', descripcion: 'descripcion' }];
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
  idParametroMatriz = '';
  idComponente = '';
  idActividad = '';
  idParametroGrupo = '';
  idParametroVariable = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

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
    this.parametersForm = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50), this.noSpecialCharsValidator()]],
      id: ['', [Validators.nullValidator]],
    });
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit() {
    this.navigationService.updateBreadcrumbs(
      'admin/parametros-tecnica',
      this.routeActive.snapshot.params
    );

    this.idParametro = this.routeActive.snapshot.params['idParametro'];

    if (this.idParametro == '1') {
      this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }
    this.routeActive.paramMap.subscribe((params) => {
      const idParametroMatriz = params.get('idParametroMatriz');
      this.idParametroMatriz = idParametroMatriz ? idParametroMatriz : '';
      const idComponente = params.get('idParametroComponente');
      this.idComponente = idComponente ? idComponente : '';
      const idActividad = params.get('idParametroActividad');
      this.idActividad = idActividad ? idActividad : '';
      const idParametroGrupo = params.get('idParametroGrupo');
      this.idParametroGrupo = idParametroGrupo ? idParametroGrupo : '';
      const idParametroVariable = params.get('idParametroVariable');
      this.idParametroVariable = idParametroVariable ? idParametroVariable : '';
    });
    this.getAllMatriz();
    this.getUserData();
  }

  getAllMatriz() {
    this.parametersService
      .getTecnicaPorVariable(
        parseInt(this.idParametro),
        this.idParametroMatriz,
        this.idComponente,
        this.idActividad,
        this.idParametroGrupo,
        this.idParametroVariable
      )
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

  createTecnical() {
    this.parametersForm.patchValue({
      descripcion: '',
      id: 0,
    });
    this.action = 'Crear';

    this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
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

  onSave() {
    const data = {
      idTecnica: this.parametersForm.value.id,
      idVariable: this.idParametroVariable,
      idGrupo: this.idParametroGrupo,
      idMatriz: this.idParametroMatriz,
      idComponent: this.idComponente,
      idActividad: this.idActividad,
      descripcion: this.parametersForm.value.descripcion,
      acreditacionAutorizacion: this.idParametro,
      fechaCreacion: new Date(),
      usuarioCreacion: this.rolUser + '-' + this.nameUser,
      usuarioModificacion: this.rolUser + '-' + this.nameUser,
      fechaModificacion: new Date(),
    };


    if (this.parametersForm.valid) {
      if (this.action == 'Crear') {
        this.parametersService.InsertTecnica(data).subscribe((data: any) => {
          if (data.isSuccess) {
            this.snackbarService.open(data.messages, 'Correcto', 'success');
            this.getAllMatriz();
          } else {
            this.snackbarService.open(data.messages, 'Error', 'error');
          }
        });
      } else if (this.action == 'Editar') {
        this.parametersService.EditTecnica(data).subscribe((data: any) => {
          if (data) {
            ;
            this.snackbarService.open(data.messages, 'Correcto', 'success');
            this.getAllMatriz();
          } else {
            this.snackbarService.open(data.messages, 'Error', 'error');
          }
        });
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
      this.router.navigate([
        `/admin/parametros-metodo/${this.idParametro}/${this.idParametroMatriz}/${this.idComponente}/${this.idActividad}/${this.idParametroGrupo}/${this.idParametroVariable}/${actionElement.element.idTecnica}`,
      ]);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
        id: actionElement.element.idTecnica,
      });
      this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
    }
  }
}
