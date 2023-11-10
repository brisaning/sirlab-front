import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { RolesService } from 'src/app/services/admin/roles/roles.service';

import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import {
  responseRoles,
  showtabletRoles,
  responseRolesResult
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { PermissionsService } from 'src/app/services/admin/permissions/permissions.service';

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

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  header: headerTable[] = [
    { name: 'Módulo', descripcion: 'descripcion' },
    { name: 'id', descripcion: 'id' },
  ];

  data: showtabletRoles[] = [];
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
    isSuccess: false
  };

  roleForm: FormGroup;

  permmision_list:any=[
    {
      "value": 1,
      "label": "Item 1",
      "name": "item1"
    },
    {
      "value": 2,
      "label": "Item 2",
      "name": "item2"
    }
  ]
  permisions : showtabletRoles[] = [];

  title:string='';
  action: string='';

  constructor(
    private router: Router,
    private rolesSvc: RolesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private permSvc: PermissionsService,
  ) {
    this.roleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(6)]],
      id:  ['', [Validators.required]],
      permissionsList : ['', [Validators.required]]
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
      this. openDialogCustom(actionElement.element.descripcion, actionElement.element.descripcion);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.roleForm.patchValue({
        name: actionElement.element.descripcion,
        descripcion: actionElement.element.descripcion,
        permissionsList: [true, false, true],
        id: actionElement.element.id
      });
      this.title = actionElement.element.descripcion;
      this.openDialogWithTemplate(this.editTemplate);
    }  else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate);
    }
  }

  createRol(){
    this.action = 'Crear';
    this.title = '';
    this.openDialogWithTemplate(this.editTemplate);
  }

  openDialogWithTemplate(templateSelect: TemplateRef<any>) {
    this.matDialogRef = this.dialogService
      .openDialogTemplate({  template: templateSelect })

      this.matDialogRef.afterClosed()
      .subscribe((res) => {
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

  getAllPermissions(){
    this.permSvc.getPermissions().subscribe((data: responseRoles) => {
      if (data.result) {
        this.permisions = data.result.map((element) => {
          return { descripcion: element.descripcion.trim(), id: element.idRol, selected:false };
        });
      }
    });
  }

  createRolSubmit(){
    if (this.roleForm.valid) {

    }
  }

  editRolSubmit(){
    if (this.roleForm.valid) {

    }
  }

  deleteRol(){

  }
}
