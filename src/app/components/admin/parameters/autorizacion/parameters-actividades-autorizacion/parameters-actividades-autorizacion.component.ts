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

@Component({
  selector: 'app-parameters-actividades-autorizacion',
  templateUrl: './parameters-actividades-autorizacion.component.html',
  styleUrls: ['./parameters-actividades-autorizacion.component.scss']
})
export class ParametersActividadesAutorizacionComponent {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  yourHeaders: any[] = [{ name: 'ACTIVIDADES', descripcion: 'descripcion' }];
  yourData: any[] = [];

  yourHeaders2: any[] = [{ name: 'CLASE DE EQUIPO', descripcion: 'descripcion' }];
  yourData2: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2, msg: 'Editar'},
  ];

  dataStatic2: any[] = [];
  yourActions2: any[] = [
    { icon: 'edit', id: 2, msg: 'Editar'},
    { icon: 'add_circle', id: 1, msg: 'nuevo párametro' },
  ];

  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  searchTerm2 = '';
  idParametro ='';
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  action = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;
  idParametroMatriz='';
  idComponente='';
  titleActividad ='';

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private store: Store,
    private snackbarService: SnackbarService,
  ) {
    this.parametersForm = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(50)]],
      id:['', [Validators.nullValidator]]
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

    if (this.idParametro == '1') {
       this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }
    this.routeActive.paramMap.subscribe((params) => {
      const idParametroMatriz = params.get('idParametroMatriz');
      this.idParametroMatriz = idParametroMatriz?idParametroMatriz:'';
      const idComponente = params.get('idParametroComponente');
      this.idComponente = idComponente?idComponente:'';
      this.getAllActividad(idParametroMatriz, idComponente);
      this.getAllClaseEquipo(idParametroMatriz, idComponente);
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

  getAllActividad(idMatriz:string|null, idComponente:string|null) {
    this.parametersService.getActividadPorMatrizComponente(parseInt(this.idParametro),idMatriz, idComponente).subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.dataStatic = data;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  getAllClaseEquipo(idMatriz:string|null, idComponente:string|null) {
    this.parametersService.getClaseEquipoPorMatrizComponente(parseInt(this.idParametro),idMatriz, idComponente).subscribe((data) => {
      if (data) {
        this.yourData2 = data;
        this.dataStatic2 = data;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  onSearch() {
    console.log(this.dataStatic);
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  onSearch2() {
    console.log(this.dataStatic);
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  onSave() {
    const data = {
      idMatriz: this.idParametroMatriz,
      idComponent: this.idComponente,
      idActividad: this.parametersForm.value.id,
      idClaseEquipo: this.parametersForm.value.id,
      descripcion: this.parametersForm.value.descripcion,
      acreditacionAutorizacion: parseInt(this.idParametro),
      fechaCreacion: new Date(),
      usuarioCreacion: this.rolUser + '-' + this.nameUser,
      usuarioModificacion: this.rolUser + '-' + this.nameUser,
      fechaModificacion: new Date(),
    };


    if (this.parametersForm.valid) {
      if (this.action == 'Crear' && this.titleActividad == 'ACTIVIDAD') {
        this.parametersService.InsertActividad(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
              this.getAllActividad(this.idParametroMatriz, this.idComponente);
            } else {
              this.snackbarService.open(response.messages, 'Error', 'error');
            }
          },
          (error) => {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        );
      } else if (this.action == 'Editar'  && this.titleActividad == 'ACTIVIDAD') {
        this.parametersService.EditActividad(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
              this.getAllActividad(this.idParametroMatriz, this.idComponente);
            } else {
              this.snackbarService.open(response.messages, 'Error', 'error');
            }
          },
          (error) => {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        );
      }

      if (this.action == 'Crear' && this.titleActividad=='CLASE DE EQUIPO') {
        this.parametersService.InsertClaseEquipo(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
              this.getAllActividad(this.idParametroMatriz, this.idComponente);
            } else {
              this.snackbarService.open(response.messages, 'Error', 'error');
            }
          },
          (error) => {
            this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
          }
        );
      } else if (this.action == 'Editar' && this.titleActividad=='CLASE DE EQUIPO') {
        this.parametersService.EditClaseEquipo(data).subscribe(
          (response) => {
            if (response.isSuccess) {
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
              this.getAllActividad(this.idParametroMatriz, this.idComponente);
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

  createActivity(origen:string) {
    this.titleActividad = 'CREAR ' + origen;
    this.parametersForm.patchValue({
      descripcion: '',
      id:0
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
    if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
        id:actionElement.element.idActividad
      });
      this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
    }
  }

  handleAction2(actionElement: any) {
    if (Action.create === actionElement.action) {
      this.router.navigate([
        `/admin/parametros-tipofuentemovil/${this.idParametro}/${this.idParametroMatriz}/${this.idComponente}/${actionElement.element.idActividad}`,
      ]);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        descripcion: actionElement.element.descripcion,
        id:actionElement.element.idActividad
      });
      this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
    }
  }

}
