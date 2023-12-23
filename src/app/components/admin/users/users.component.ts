import {
  ChangeDetectorRef,
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { UsersService } from 'src/app/services/admin/users/users.service';
import {
  responseRoles,
  responseRolesResult,
  responsegetAllUser,
  showTableUsers,
  showtabletRoles,
} from 'src/app/core/models/admin.model';
import {
  headerTable,
  actionTable,
  Cities,
  Item,
} from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { AuthService } from 'src/app/services/auth/auth.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { SnackbarComponent } from 'src/app/shared/snackbar/snackbar.component';
import { requestChangePassword } from 'src/app/core/models/auth.model';
import { RolesService } from 'src/app/services/admin/roles/roles.service';
import { MatCheckboxChange } from '@angular/material/checkbox';
import { Observable, map } from 'rxjs';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild(SnackbarComponent)
  snackbar!: SnackbarComponent;

  @ViewChild('delete', { static: true })
  deleteTemplate!: TemplateRef<any>;

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  @ViewChild('editPassword', { static: true })
  editPasswordTemplate!: TemplateRef<any>;

  @ViewChild('blockUser', { static: true })
  blockUserTemplate!: TemplateRef<any>;

  @ViewChild('asignarRoles', { static: true })
  asignarRolesTemplate!: TemplateRef<any>;

  header: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'Apellidos', descripcion: 'apellidos' },
    { name: 'Documento', descripcion: 'numeroDocumento' },
    { name: 'Correo electronico', descripcion: 'correoElectronico' },
    { name: 'fechaRegistro', descripcion: 'fechaRegistro' },
    { name: 'idOrganizacion', descripcion: 'idOrganizacion' },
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
    userName: '',
    idUsuario: 0,
    activate: 0,
  };

  title: string = '';
  action: string = '';

  data: showTableUsers[] = [];
  dataRoles: showtabletRoles[] = [];
  dataStatic: showTableUsers[] = [];
  actions: actionTable[] = [
    { icon: 'edit', id: 2 },
    { icon: 'verified_user', id: 7 },
    { icon: 'lock', id: 5 },
  ];

  viewPass = false;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  userForm: FormGroup;
  typeDocument = new FormControl('');
  locateexpidition = new FormControl('');

  updatePasswordForm: FormGroup;

  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];

  message!: string;
  actionMessage!: string;
  panelClass!: string;
  textoDialog: string = '';
  descripDialog: string = '';

  coincidirPassword = false;

  constructor(
    private snackbarService: SnackbarService,
    private usrSvc: UsersService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private authSvc: AuthService,
    private rolesSvc: RolesService,
    private gnralSrv: GeneralhttpService
  ) {
    this.userForm = this.fb.group({
      id: ['', Validators.nullValidator],
      name: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          this.noNumbersValidator()
        ],
      ],
      lastname: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(50),
          this.noNumbersValidator()
        ],
      ],
      typeDocument: ['', Validators.required],
      numdDocumento: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(10),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      locateexpidition: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, Validators.pattern(/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{1,}$/)]],
      /*  NewPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(10),
          Validators.pattern(/^[A-Za-z0-9%-.@]*$/),
        ],
      ],
      RepetNewPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(10),
          Validators.pattern(/^[A-Za-z0-9%-.@]*$/),
        ],
      ], */
    });

    this.updatePasswordForm = this.fb.group({
      NewPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(10),
          Validators.pattern(/^(?=.*((\S*\d){1,}))(?=.*((\S*[A-Z]){1,}))(?=.*[a-z])(?=.*[\W])\S{8,}$/),
        ],
      ],
      RepetNewPassword: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(10),
          Validators.pattern(/^(?=.*((\S*\d){1,}))(?=.*((\S*[A-Z]){1,}))(?=.*[a-z])(?=.*[\W])\S{8,}$/),
        ],
      ],
    });
  }

  noNumbersValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const forbidden = /[0-9]/.test(control.value);
      return forbidden ? { 'noNumbers': { value: control.value } } : null;
    };
  }

  ngOnInit() {
    this.getAllUser();
    this.getTypeDocuments();
    this.getCities();
  }

  getAllUser() {
    this.usrSvc.GetAllUser().subscribe((data: responsegetAllUser) => {
      if (data.result) {
        //console.log(data.result);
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
            idUsuario: element.idUsuario,
            locateexpidition: element.idCiudad,
            idTipoDocumento: element.idTipoDocumento,
            activate: element.estado,
          };
        });
        // console.log(this.data);
        this.dataStatic = this.data;
        this.cdr.detectChanges();
        this.tableComp.cargeData();
      }
    });
  }

  getTypeDocuments() {
    this.authSvc.getTypeDocument().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.typeDocumentList = data;
      } else {
      }
    });
  }

  getCities() {
    this.gnralSrv.getTypeCities().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.locateexpiditionList = data;
      } else {
      }
    });
  }

  getRoles(): Observable<{ descripcion: string, id: number }[]> {
    return this.rolesSvc.getRoles().pipe(
      map((data: responseRoles) => {
        if (data.result) {
          return data.result.map((element) => ({
            descripcion: element.descripcion.trim(),
            id: element.idRol,
          }));
        } else {
          // Puedes manejar el caso en que data.result no exista según tus necesidades.
          return [];
        }
      })
    );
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

  clearSearch() {
    this.searchTerm = '';
    this.data = this.dataStatic.filter((item) =>
      item.nombres.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  handleAction(actionElement: any) {
    //console.log(actionElement);
    this.userSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this.openDialogCustom(
        actionElement.element.descripcion,
        actionElement.element.descripcion
      );
    } else if (Action.update === actionElement.action) {
      //console.log(actionElement);
      this.action = 'Editar';
      this.userForm.patchValue({
        name: actionElement.element.nombres,
        lastname: actionElement.element.apellidos,
        typeDocument: actionElement.element.idTipoDocumento,
        numdDocumento: actionElement.element.numeroDocumento,
        locateexpidition: actionElement.element.idCiudad,
        email: actionElement.element.correoElectronico,
        tipoDoc: actionElement.element.idTipoDocumento,
        id: actionElement.element.idUsuario,
      });
      this.title =
        actionElement.element.nombres + ' ' + actionElement.element.apellidos;

      this.openDialogWithTemplate(this.editTemplate, '500px', '600px');
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate);
    } else if (Action.AddRol === actionElement.action) {
      this.title =
        actionElement.element.nombres + ' ' + actionElement.element.apellidos;
      this.action = 'AddRol';

      this.getRoles().subscribe(data=>{

        this.dataRoles = data

        this.usrSvc
        .GetallUsuarioRoles(actionElement.element.idUsuario)
        .subscribe((data) => {
          if (data.isSuccess) {
            this.relacionarRolesUser(data.result);
            this.openDialogWithTemplate(this.asignarRolesTemplate, '500px', '600px');
          } else {
            console.log(data);
          }
        });
      });


    } else if (Action.lock === actionElement.action) {
      this.action = 'Activar';
      if (this.userSelect.activate) {
        this.textoDialog = '¿Está seguro que desea desactivar el usuario?';
        this.descripDialog =
          'Tenga en cuenta que una vez desactivado el usuario este ya no podrá acceder más al aplicativo';
      } else {
        this.textoDialog = '¿Está seguro que desea activar el usuario?';
        this.descripDialog =
          'Tenga en cuenta que una vez haya activado el usuario este podrá acceder al aplicativo y realizar todas las funciones de acuerdo al rol que pertenece';
      }
      this.openDialogWithTemplate(this.blockUserTemplate, '200px', '400px');
    }
  }

  relacionarRolesUser(rolesUser: responseRolesResult[]) {
    for (let i = 0; i < this.dataRoles.length; i++) {
      //console.log(this.permisions[i]);
      for (let j = 0; j < rolesUser.length; j++) {
        // console.log(this.permisions[i], ResultPermis[j]);
        if (this.dataRoles[i].id === rolesUser[j].idRol) {
          this.dataRoles[i].selected = true;
          break; // Romper el bucle interno si se encuentra una coincidencia
        }
      }
    }
  }

  createUser() {
    this.userForm.reset();
    this.action = 'Crear';
    this.userForm.patchValue({
      id: 0,
    });
    this.title = '';
    this.openDialogWithTemplate(this.editTemplate, '500px', '600px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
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

  editUserSubmit() {
    const now = new Date();
    const formattedDate = now.toISOString();
    let objRequestRegister = {};

    if (this.action == 'Editar' || this.action == 'Crear') {
      objRequestRegister = {
        idUsuario: this.userForm.value.id,
        fechaRegistro: formattedDate,
        nombres: this.userForm.value.name,
        apellidos: this.userForm.value.lastname,
        idTipoDocumento: this.userForm.value.typeDocument,
        numeroDocumento: this.userForm.value.numdDocumento,
        correoElectronico: this.userForm.value.email,
        idCiudad: this.userForm.value.locateexpidition,
        DescEstado: 'Inactivo',
        estado: 1,
        messages: 'mensajw',
        isSuccess: true,
        contraseña: 'x',
      };
    } else if (this.action == 'Activar' || this.action == 'UpdatePassword') {
      objRequestRegister = {
        idUsuario: this.userSelect.idUsuario,
        fechaRegistro: formattedDate,
        nombres: this.userSelect.nombres,
        apellidos: this.userSelect.apellidos,
        idTipoDocumento: this.userSelect.tipoDoc,
        numeroDocumento: this.userSelect.numeroDocumento,
        correoElectronico: this.userSelect.correoElectronico,
        idCiudad: this.userSelect.idCiudad,
        estado: this.userSelect.activate ? 0 : 1,
        descEstado: this.userSelect.activate ? 'Inactivo' : 'Activo',
        messages: 'mensajw',
        isSuccess: true,
        contraseña:
          this.action == 'Activar'
            ? ''
            : this.updatePasswordForm.value.NewPassword,
      };
    }

    //console.log(objRequestRegister);

    if (this.action == 'Crear' && this.userForm.valid) {
      this.authSvc.register(objRequestRegister).subscribe((data: any) => {
        if (data['isSuccess']) {
          this.getAllUser();
          this.showMsg(data.messages, 'success', 'success');
        } else {
          this.showMsg(data.messages, 'error', 'error');
        }
        this.closeDialog();
      });
    } else if (
      this.action == 'Activar' ||
      (this.action == 'Editar' && this.userForm.valid) ||
      this.action == 'UpdatePassword'
    ) {
      this.authSvc.editUser(objRequestRegister).subscribe((data: any) => {
        if (data['isSuccess']) {
          this.getAllUser();
          this.showMsg(data.messages, 'success', 'success');
        } else {
          this.showMsg(data.messages, 'error', 'error');
        }
        this.closeDialog();
      });
    }
  }

  serviceActivarUser() {}

  blockUser() {}

  deleteUser() {}

  showMsg(message: string, action: string, panelClass: string) {
    this.message = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }

  openChangePassword() {
    this.openDialogWithTemplate(this.editPasswordTemplate, '500px', '400px');
  }

  updatePassword() {
    if (
      this.updatePasswordForm.value.NewPassword ==
      this.updatePasswordForm.value.RepetNewPassword
    ) {
      this.action = 'UpdatePassword';
      this.editUserSubmit();
    } else {
      this.snackbarService.open('Las contraseñas ingresadas no coinciden', 'Error', 'error');
    }
  }

  onCheckboxChange(
    event: MatCheckboxChange,
    permisions: showtabletRoles
  ): void {
    const indexEncontrado = this.dataRoles.findIndex(
      (item) => item.id === permisions.id
    );

    if (event.checked) {
      this.dataRoles[indexEncontrado].selected = true;
    } else {
      this.dataRoles[indexEncontrado].selected = false;
    }

    // console.log(this.permisions);
  }

  changeRoles() {
    const now = new Date();
    const formattedDate = now.toISOString();

   
      let roles: any[] = this.dataRoles
        .filter((element) => element?.selected)
        .map((element) => ({
          idUsuarioRol: this.userSelect.idUsuario,
          idRol: element.id,
          idusuario: this.userSelect.idUsuario,
          descRol: element.descripcion,
          nombre: 'string',
          messages: 'string',
          isSuccess: true,
        }));
        
    if (roles.length > 0) {
      this.usrSvc.AddRolUser(roles).subscribe((data: any) => {
        if (data) {
          this.snackbarService.open('Permisos guardados correctamente', 'Correcto', 'success');
        } else {
          this.snackbarService.open('Ha ocurrido un error', 'Error', 'error');
        }
        this.closeDialog();
      });
    } else {
      this.snackbarService.open('Debe seleccionar por lo menos un rol', 'Advertencia', 'warning');
    }
  }

  changeViewPassword(){
    this.viewPass = this.viewPass? false: true;
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }
}
