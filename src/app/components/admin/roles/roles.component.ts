import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { RolesService } from 'src/app/services/admin/roles/roles.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { responseRoles, showtabletRoles, responseRolesResult } from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { PermissionsService } from 'src/app/services/admin/permissions/permissions.service';
import { ModulesService } from 'src/app/services/admin/modules/modules.service';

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
    { icon: 'visibility', id: 4 },
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
  ];

  rolSelect: responseRolesResult = {
    idRol: 0,
    descripcion: '',
    messages: '',
    isSuccess: false,
    idAcceso:0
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
  action: string = '';

  constructor(
    private modSvc: ModulesService,
    private rolesSvc: RolesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private permSvc: PermissionsService
  ) {
    this.roleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(6)]],
      id: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.rolesSvc.getRoles().subscribe((data: responseRoles) => {
      if (data.result) {
        this.data = data.result.map((element) => {
          return { descripcion: element.descripcion.trim(), id: element.idRol };
        });
        //console.log(this.data);
        this.dataStatic = this.data;
        this.cdr.detectChanges();
        this.tableComp.cargeData();
      }
    });
    this.getAllPermissions();
    this.GetAllModules();
  }

  onSearch() {
    this.data = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  handleAction(actionElement: any) {
    //console.log(Action.read ,actionElement);
    this.rolSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this.title = actionElement.element.descripcion;
      this.viewAllRolesSeguridad(actionElement.element.id);
      this.actions2 = [];
      this.openDialogWithTemplate(this.viewTemplate, '600px', '80%');
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.roleForm.patchValue({
        name: actionElement.element.descripcion,
        descripcion: actionElement.element.descripcion,
        permissionsList: [true, false, true],
        id: actionElement.element.id,
      });
      this.title = actionElement.element.descripcion;
      this.viewAllRolesSeguridad(actionElement.element.id);
      this.actions2 = [
        { icon: 'edit', id: 2 },
        { icon: 'block', id: 5 },
      ];
      this.openDialogWithTemplate(this.editTemplate, '600px', '80%');
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate, '250px', '400px');
    }
  }

  createRol() {
    this.action = 'Crear';
    this.title = '';
    this.roleForm.reset();
    this.dataAllRolesSeguridad = [];
    this.openDialogWithTemplate(this.editTemplate);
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

  onCheckboxChange(event: MatCheckboxChange, permissionName: number): void {
    if (event.checked) {
      // La casilla de verificación se ha marcado, realiza la lógica necesaria aquí
      console.log(`Marcada: ${permissionName}`);
    } else {
      // La casilla de verificación se ha desmarcado, realiza la lógica necesaria aquí
      console.log(`Desmarcada: ${permissionName}`);
    }
  }

  getAllPermissions() {
    this.permSvc.getPermissions().subscribe((data: responseRoles) => {
      if (data.result) {
        console.log(data);
        this.permisions = data.result.map((element) => {
          return {
            descripcion: element.descripcion.trim(),
            id: element.idAcceso,
            selected: false,
          };
        });
      }
    });
  }

  createRolSubmit() {

    console.log(this.action );
    this.roleForm.patchValue({
      id: 0,
    });
    if (this.roleForm.valid) {
      const dataForm = {
        idRol: 0,
        descripcion: this.roleForm.value.name,
        detalle: this.roleForm.value.descripcion,
        messages: 'string',
        isSuccess: true,
      };

      this.rolesSvc.registerRol(dataForm).subscribe((data: responseRoles) => {
        console.log(data);
        if (data.result) {
          alert('Registro insertado correctamente');
        } else {
          alert('ha ocurrido u error');
        }
      });
    }
  }

  editRolSubmit() {
    if (this.action == 'Crear') {
      this.createRolSubmit();
    } else {
      if (this.roleForm.valid) {
        if (this.roleForm.valid) {
          const dataForm = {
            idRol: 0,
            descripcion: this.roleForm.value.name,
            detalle: this.roleForm.value.descripcion,
            messages: 'string',
            isSuccess: true,
          };
          this.rolesSvc.editRol(dataForm).subscribe((data: responseRoles) => {
            if (data.result) {
              alert('Registro insertado correctamente');
            } else {
              alert('ha ocurrido u error2');
            }
          });
        }
      }
    }
  }

  deleteRol() {}
  dataAllRolesSeguridad: any[] = [];
  headerAllRolesSeguridad: headerTable[] = [
    { name: 'Módulo', descripcion: 'desOpcion' },
    { name: 'Permiso', descripcion: 'desAcceso' },
    { name: 'Estado', descripcion: 'activo' },
  ];
  actions2: actionTable[] = [];
  viewAllRolesSeguridad(id: number) {
    this.rolesSvc.GetallRolesSeguridad(id, 1).subscribe((data: responseRoles) => {
      if (data.result) {
        console.log(data);
        this.dataAllRolesSeguridad = this.dataAllRolesSeguridad =
          data.result.map((element) => {
            return {
              desOpcion: element.desOpcion,
              desAcceso: element.desAcceso,
              activo: element.activate == 0 ? 'Activo' : 'Inactivo',
              idAcceso: element.idAcceso,
              idOpcion: element.idOpcion,
              idRol: element.idRol,
            };
          });
      }
    });
  }

  abrirDialoAddAccesso() {
    this.action = 'asignarPermiso';
    this.GetPermisoById(1, 1);
  }

  title2 ='';

  handleAction2(actionElement: any) {
    if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.GetPermisoById(
        actionElement.element.idOpcion,
        actionElement.element.idAcceso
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

  GetPermisoById(id_modulo: number, id_permiso: number) {
    this.rolesSvc
      .GetallRolesSeguridad(id_modulo, id_permiso)
      .subscribe((data: responseRoles) => {
        if (data.result) {
          console.log(data);

          console.log( this.permisions);
          //this.permisions = data.result.map((element) => {

          for (let i = 0; i < this.permisions.length; i++) {
            console.log(this.permisions[i]);
            for (let j = 0; j < data.result.length; j++) {
              console.log(this.permisions[i], data.result[j].detalle)
              if (this.permisions[i].detalle === data.result[j].detalle) {
                this.permisions[i].selected = true;
                break; // Romper el bucle interno si se encuentra una coincidencia
              }
            }
          }
        }
      });

    this.openDialogWithTemplate(this.asignarAccessoTemplate, '500px', '400px');
  }

  changePermissions() {}

  GetAllModules() {
    this.modSvc.GetAllModulos().subscribe((data: responseRoles) => {
      if (data.result) {
        this.dataModules = data.result.map((element) => {
          return { descripcion: element.descripcion.trim(), id: element.idRol };
        });
      }
    });
  }
}
