import {
  ChangeDetectorRef,
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { RolesService } from 'src/app/services/admin/roles/roles.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import {
  responseRoles,
  showtabletRoles,
  responseRolesResult,
  permiResponse,
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { PermissionsService } from 'src/app/services/admin/permissions/permissions.service';
import { ModulesService } from 'src/app/services/admin/modules/modules.service';
import { responseHttp } from 'src/app/core/models/admin.model';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.scss'],
})
export class RolesComponent implements OnInit {
  searchTerm = '';

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('delete', { static: true })
  deleteTemplate!: TemplateRef<any>;

  @ViewChild('activate', { static: true })
  activateTemplate!: TemplateRef<any>;

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  @ViewChild('view', { static: true })
  viewTemplate!: TemplateRef<any>;

  @ViewChild('asignarAccesso', { static: true })
  asignarAccessoTemplate!: TemplateRef<any>;

  header: headerTable[] = [
    { name: 'Rol', descripcion: 'descripcion' },
    { name: 'id', descripcion: 'id' },
  ];

  data: showtabletRoles[] = [];
  dataModules: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Ver'},
    { icon: 'edit', id: 2, msg: 'Editar'},
    { icon: 'delete', id: 3, msg: 'Eliminar' },
  ];

  rolSelect: responseRolesResult = {
    idRol: 0,
    descripcion: '',
    messages: '',
    isSuccess: false,
    idAcceso: 0,
    idAccesos: 0,
  };

  roleForm: FormGroup;

  permmision_list: any = [
    {
      value: 1,
      label: 'Item 1',
      name: 'item1',
    },
    {
      value: 2,
      label: 'Item 2',
      name: 'item2',
    },
  ];
  permisions: showtabletRoles[] = [];

  title: string = '';
  detalle: string = '';
  action: string = '';
  addAccessos: boolean = false;
  moduloSelect = {
    descripcion: '',
    id: 0,
  };

  dataAllRolesSeguridad: any[] = [];
  headerAllRolesSeguridad: headerTable[] = [
    { name: 'Módulo', descripcion: 'desOpcion' },
    { name: 'Permiso', descripcion: 'desAcceso' },
    { name: 'Estado', descripcion: 'activo' },
  ];
  actions2: actionTable[] = [];

  title2 = '';

  dataSelect = {
    idOpcion: 0,
    descRol: '',
    desOpcion: '',
    messages: '',
    detalleRol: '',
    idRol: 0,
  };


  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser= '';
  nameUser = '';

  constructor(
    private modSvc: ModulesService,
    private rolesSvc: RolesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private permSvc: PermissionsService,
    private store: Store,
    private snackbarService: SnackbarService,
  ) {
    this.roleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      descripcion: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(250)]],
      id: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.dataRol();
    this.getAllPermissions();
    this.GetAllModules();
    this.getUserData();
  }

  dataRol() {
    this.rolesSvc.getRoles().subscribe((data: responseRoles) => {
      if (data.result) {
        this.data = data.result.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.idRol,
            detalle: element.detalle,
          };
        });
        //console.log(this.data);
        this.dataStatic = this.data;
      }
    });
  }

  getUserData(){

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

  onSearch() {
    this.data = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.data = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  handleAction(actionElement: any) {
    this.rolSelect = actionElement.element;
    if (Action.delete === actionElement.action) {
      this.rolSelect.idRol = actionElement.element.id;
      this.openDialogWithTemplate(this.deleteTemplate, '250px', '400px');
    }
    if (Action.read === actionElement.action) {
      this.title = actionElement.element.descripcion;
      this.detalle = actionElement.element.detalle;
      this.viewAllRolesSeguridad(
        actionElement.element.id,
        actionElement.element.id_modulo
      );
      this.actions2 = [];
      /*  this.cdr.detectChanges();
      this.tableComp.cargeData(); */

      this.openDialogWithTemplate(this.viewTemplate, '600px', '80%');
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.addAccessos = true;
      this.roleForm.patchValue({
        name: actionElement.element.descripcion,
        descripcion: actionElement.element.detalle,
        permissionsList: [true, false, true],
        id: actionElement.element.id,
      });
      this.title = actionElement.element.descripcion;
      this.viewAllRolesSeguridad(
        actionElement.element.id,
        actionElement.element.id_modulo
      );
      this.actions2 = [
        { icon: 'edit', id: 2, msg: 'Editar'},
        { icon: 'lock-outline', id: 5 },
      ];
      /*
      this.cdr.detectChanges();
      this.tableComp.cargeData(); */
      this.openDialogWithTemplate(this.editTemplate, '600px', '80%');
    }
  }

  createRol() {
    this.addAccessos = false;
    this.action = 'Crear';
    this.title = '';
    this.roleForm.reset();
    this.dataAllRolesSeguridad = [];
    this.openDialogWithTemplate(this.editTemplate, '400px', '500px');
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

  onCheckboxChange(
    event: MatCheckboxChange,
    permisions: showtabletRoles
  ): void {
    const indexEncontrado = this.permisions.findIndex(
      (item) => item.id === permisions.id
    );

    if (event.checked) {
      this.permisions[indexEncontrado].selected = true;
    } else {
      this.permisions[indexEncontrado].selected = false;
    }

    // console.log(this.permisions);
  }

  getAllPermissions() {
    this.permSvc.getPermissions().subscribe((data: responseRoles) => {
      if (data.result) {
        //console.log(data);
        this.permisions = data.result.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.idAccesos,
            selected: false,
          };
        });
      }
    });
  }

  createRolSubmit() {
    //console.log(this.action);
    this.roleForm.patchValue({
      id: 0,
    });
    if (this.roleForm.valid) {
      const dataForm = {
        idRol: 0,
        descripcion: this.roleForm.value.name,
        detalle: this.roleForm.value.descripcion,
        fechaCreacion: new Date(),
        fechaModificacion: new Date(),
        usuariocreacion: this.rolUser + '-' + this.nameUser,
        messages: '',
        isSuccess: true,
      };

      this.rolesSvc
        .registerRol(dataForm)
        .subscribe((data: responseRolesResult) => {
          console.log(data);
          if (data.isSuccess) {
            this.dataSelect.idRol = data.idRol;
            this.snackbarService.open(data.messages, 'Correcto', 'success');
          } else {
            this.snackbarService.open(data.messages, 'Error', 'error');
            this.roleForm.reset();
          }
          this.closeDialog();
        });
    }
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

  editRolSubmit() {
    if (this.action == 'Crear') {
      this.createRolSubmit();
    } else {
      if (this.roleForm.valid) {
        if (this.roleForm.valid) {
          const dataForm = {
            idRol: this.roleForm.value.id,
            descripcion: this.roleForm.value.name,
            detalle: this.roleForm.value.descripcion,
            messages: 'string',
            isSuccess: true,
            Usuariocreacion: new Date(),
          };

          this.rolesSvc.editRol(dataForm).subscribe((data: responseRoles) => {

            if (data.isSuccess) {
              this.dataRol();
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
            } else {
              this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');

            }
            this.roleForm.reset();
            this.dataRol();
            this.closeDialog();
          });
        }
      }
    }
  }

  insertPermissions() {
    const nuevoArray = this.permisions.map((item) => ({
      idAccesos: item.id,
      descripcion: item.descripcion,
      detalle: '',
      activo: item.selected ? 1 : 0,
    }));

    const dataAccess: permiResponse = {
      idRolesSeguridad: this.roleForm.value.id,
      idRol: this.roleForm.value.id,
      idOpcion: this.dataSelect.idOpcion,
      isSuccess: true,
      descRol: this.dataSelect.descRol,
      desOpcion: this.dataSelect.desOpcion,
      messages: 'string',
      detalleRol: this.dataSelect.detalleRol,
      permisos: nuevoArray,
    };
    console.log(dataAccess);
    //console.log(this.permisions);
    // console.log(this.dataAllRolesSeguridad);

    this.rolesSvc.InsertRolesSeguridad(dataAccess).subscribe((data) => {
      console.log(data);
      if (data) {
        this.updatetablaPerm();
        this.closeDialog();
      } else {
        this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
      }
      this.dataRol();
    });
  }

  updatetablaPerm() {
    const indexEncontrado = this.dataAllRolesSeguridad.findIndex(
      (item) => item.idOpcion === this.dataSelect.idOpcion
    );
    const elementosSeleccionados = this.permisions.filter(
      (item) => item.selected
    );
    const descripcionesSeleccionadas = elementosSeleccionados.map(
      (item) => item.descripcion
    );
    const resultado = descripcionesSeleccionadas.join(', \n');
    // console.log(indexEncontrado, resultado);

    if (indexEncontrado != -1) {
      this.dataAllRolesSeguridad[indexEncontrado].desAcceso = resultado;
    } else {
      if (this.moduloSelect.id == 0) {
        this.snackbarService.open('Selecciona un módulo por favor.', 'Info', 'info');
      } else {
        let arraAux: any = [...this.dataAllRolesSeguridad];
        elementosSeleccionados.map((element) => {
          let data = {
            activo: 'Activo',
            desAcceso: element.descripcion,
            desOpcion: this.moduloSelect.descripcion,
            idAcceso: element.id,
            idOpcion: this.moduloSelect.id,
            idRol: this.roleForm.value.id,
          };
          arraAux.push(data);
        });
        //activo: number; desAcceso: string; desOpcion: number; idAcceso: number; idOpcion: number; idRol: number;
        //console.log(this.dataAllRolesSeguridad);
        this.dataAllRolesSeguridad = arraAux;
        this.combinarArrModulos();
      }
    }
  }

  deleteRol() {
    this.rolesSvc.deleteRoles(this.rolSelect.idRol).subscribe((data) => {
      if (data) {
        console.log(data);
        if (data.isSuccess) {
          this.snackbarService.open('Se ha eliminado el registro correctamente', 'Correcto', 'success');
          this.dataRol();
        }
        if (
          !data.isSuccess &&
          data.messages ==
            'Rol tiene permisos.. por favor elimine los permisos primero'
        ) {
          this.snackbarService.open('Rol tiene permisos.. por favor elimine los permisos primero', 'Error', 'error');
        }
        this.closeDialog();
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        this.closeDialog();
      }
    });
  }


  combinarArrModulos() {
    /* combinar arrays */

    const resultado: any = [];
    this.dataAllRolesSeguridad.forEach((obj) => {
      console.log(obj );
      if (obj.activo =="Activo" ) {
        if (resultado[obj.idOpcion]) {
        resultado[obj.idOpcion].desAcceso += `, ${obj.desAcceso}`;
      } else {
        resultado[obj.idOpcion] = { ...obj };
      }
      }

    });

    this.dataAllRolesSeguridad = resultado.filter(
      (elemento: null | undefined) =>
        elemento !== null && elemento !== undefined
    );
    /* fin combinar arrays */
  }

  viewAllRolesSeguridad(id: number, id_rol: number) {
    this.dataAllRolesSeguridad = [];
    this.rolesSvc
      .GetallRolesSeguridadxRol(id)
      .subscribe((data: responseRoles) => {
        if (data.result) {
          //console.log(data.result);
          this.dataAllRolesSeguridad = data.result.map((element) => {
            return {
              desOpcion: element.desOpcion,
              desAcceso: element.desAcceso,
              activo: element.activo == 0 ? 'Inactivo' : 'Activo',
              idAcceso: element.activo,
              idOpcion: element.idOpcion,
              idRol: element.idRol,
            };
          });
          this.combinarArrModulos();
        }
      });
  }

  abrirDialoAddAccesso() {
    this.action = 'asignarPermiso';
    this.GetPermisoById(1, 1);
  }



  handleAction2(actionElement: any) {
    this.dataSelect.idOpcion = actionElement.element.idOpcion;
    this.dataSelect.idRol = actionElement.element.idRol;
    this.dataSelect.descRol = this.roleForm.value.name;
    this.dataSelect.desOpcion = actionElement.element.desOpcion;
    this.dataSelect.detalleRol = this.roleForm.value.descripcion;
    //console.log(actionElement)
    if (Action.update === actionElement.action) {
      this.action = 'Editar';

      this.GetPermisoById(
        actionElement.element.idRol,
        actionElement.element.idOpcion
      );
    } else if (Action.lock == actionElement.action) {
      this.title2 = actionElement.element.desOpcion;
      if (actionElement.element.activate == 'Activo') {
        this.action = 'desactivar';
      } else {
        this.action = 'activar';
      }
      this.openDialogWithTemplate(this.activateTemplate, '300px', '400px');
    }
  }

  activeRol() {
    this.rolesSvc
      .InactiveModulo(this.dataSelect.idRol, this.dataSelect.idOpcion)
      .subscribe((data) => {
        //console.log(data);
      });
  }

  agruparpermisos(ResultPermis: responseRolesResult[]) {
    for (let i = 0; i < this.permisions.length; i++) {
      //console.log(this.permisions[i]);
      for (let j = 0; j < ResultPermis.length; j++) {
        // console.log(this.permisions[i], ResultPermis[j]);
        if (
          this.permisions[i].descripcion === ResultPermis[j].descripcion &&
          ResultPermis[j].activo == 1
        ) {
          this.permisions[i].selected = true;
          break; // Romper el bucle interno si se encuentra una coincidencia
        }
      }
    }
  }

  GetPermisoById(id_rol: number, id_modulo: number) {
    this.rolesSvc
      .GetallRolesSeguridad(id_rol, id_modulo)
      .subscribe((data: responseRoles) => {
        if (data.result) {
          console.log(data);

          let ResultPermis = data.result;
          this.agruparpermisos(ResultPermis);
        }
      });

    this.openDialogWithTemplate(this.asignarAccessoTemplate, '500px', '400px');
  }

  changePermissions() {
    //console.log(this.moduloSelect);

    if (this.action == 'asignarPermiso') {
      this.dataSelect.idOpcion = this.moduloSelect.id;
    }

    this.insertPermissions();
  }

  GetAllModules() {
    this.modSvc.GetAllModulos().subscribe((data: responseHttp) => {
      if (data.result) {
        this.dataModules = data.result.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.idOpciones,
          };
        });
      }
    });
  }
}
