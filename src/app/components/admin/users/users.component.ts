import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { UsersService } from 'src/app/services/admin/users/users.service';
import {
  responsegetAllUser,
  showTableUsers,
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('delete', { static: true })
  deleteTemplate!: TemplateRef<any>;

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  header: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'apellidos', descripcion: 'apellidos' },
    { name: 'correoElectronico', descripcion: 'correoElectronico' },
    { name: 'fechaRegistro', descripcion: 'fechaRegistro' },
    { name: 'idCiudad', descripcion: 'idCiudad' },
    { name: 'idOrganizacion', descripcion: 'idOrganizacion' },
    { name: 'numeroDocumento', descripcion: 'numeroDocumento' },
    { name: 'phoneNumber', descripcion: 'phoneNumber' },
    { name: 'userName', descripcion: 'userName' },
  ];

  userSelect: showTableUsers = {
    nombres: '',
    apellidos: '',
    correoElectronico: '',
    fechaRegistro: new Date(),
    idCiudad: 0,
    idOrganizacion: 0,
    numeroDocumento: 0,
    phoneNumber: 0,
    userName: ''
  };

  data: showTableUsers[] = [];
  dataStatic: showTableUsers[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 4 },
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
  ];

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  userForm: FormGroup;

  constructor(
    private router: Router,
    private usrSvc: UsersService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      descripcion: ['', [Validators.required, Validators.minLength(6)]],
      id:  ['', [Validators.required]],
      permissionsList : ['', [Validators.required]]
    });
  }

  ngOnInit() {
    this.usrSvc.GetAllUser().subscribe((data: responsegetAllUser) => {
      if (data.result) {
        console.log(data.result);
        this.data = data.result.map((element) => {
          return {
            nombres: element.nombres.trim(),
            apellidos: element.apellidos.trim(),
            correoElectronico: element.correoElectronico.trim(),
            fechaRegistro: element.fechaRegistro,
            idCiudad: element.idCiudad,
            idOrganizacion: element.idOrganizacion,
            numeroDocumento: element.numeroDocumento,
            phoneNumber: element.phoneNumber,
            userName: element.userName,
          };
        });
        console.log(this.data);
        this.dataStatic = this.data;
        this.cdr.detectChanges();
        this.tableComp.cargeData();
      }
    });
  }

  onSearch() {
    this.data = this.dataStatic.filter(
      (item) =>
        item.apellidos.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.nombres.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  handleAction(actionElement: any) {
    //console.log(Action.read ,actionElement);
    this.userSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this. openDialogCustom(actionElement.element.descripcion, actionElement.element.descripcion);
    } else if (Action.update === actionElement.action) {
      this.openDialogWithTemplate(this.editTemplate);
    }  else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate);
    }
  }

  createUser(){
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

  editUserSubmit(){

  }

  deleteUser(){

  }
}
