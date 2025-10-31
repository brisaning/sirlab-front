import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../../../services/parameters/parameters.service';
import { Action } from '../../../../../core/const/action';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { NavigationService } from 'src/app/services/parameters/navigation-service.service';

@Component({
  selector: 'app-parameters-arrays',
  templateUrl: './parameters-arrays.component.html',
  styleUrls: ['./parameters-arrays.component.scss'],
})
export class ParametersArraysComponent implements OnInit {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  yourHeaders: any[] = [{ name: 'MATRIZ', descripcion: 'descripcion' }];
  yourData: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2, msg: 'Editar' },
    { icon: 'add_circle', id: 1, msg: 'nuevo párametro' },
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  idParametro = ';'
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  action = '';
  oldRoute = '';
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
    let navigation = this.router.getCurrentNavigation();
    this.oldRoute = navigation?.previousNavigation?.finalUrl?.toString() || '';
    this.parametersForm = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50), this.noSpecialCharsValidator()]],
      id: ['', [Validators.nullValidator]]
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
      'admin/parametros-matrices',
      this.routeActive.snapshot.params
    );

    if (this.idParametro == '1') {
      this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }
    this.getAllMatriz();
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

  getAllMatriz() {
    this.parametersService.getAllArrays(parseInt(this.idParametro)).subscribe((data: any[]) => {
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

  onSave() {
    const data = {
      "idMatriz": this.parametersForm.value.id,
      "descripcion": this.parametersForm.value.descripcion,
      "acreditacionAutorizacion": parseInt(this.idParametro),
      "fechaCreacion": new Date(),
      "usuarioCreacion": this.rolUser + '-' + this.nameUser,
      "usuarioModificacion": this.rolUser,
      "fechaModificacion": new Date(),
    }

    if (this.parametersForm.valid) {

      if (this.action == "Crear") {
        this.parametersService.insertMatriz(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
              this.getAllMatriz();
            } else {
              this.snackbarService.open(response.messages, 'Error', 'error');
            }
          },
          (error) => {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        );
      } else if (this.action == "Editar") {
        this.parametersService.editMatriz(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
              this.getAllMatriz();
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

  createMatriz() {
    this.parametersForm.reset();
    this.parametersForm.patchValue({
      id: 0
    });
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
        `/admin/parametros-componentes/${this.idParametro}/${actionElement.element.idMatriz}`,
      ]);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
        id: actionElement.element.idMatriz
      });
      this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
    }
  }

}
