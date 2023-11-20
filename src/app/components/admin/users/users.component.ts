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
  FormBuilder,
  FormControl,
  FormGroup,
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
    activate: 0
  };

  title: string = '';
  action: string = '';

  data: showTableUsers[] = [];
  dataRoles: showtabletRoles[] = [];
  dataStatic: showTableUsers[] = [];
  actions: actionTable[] = [
    { icon: 'edit', id: 2 },
    { icon: 'verified_user', id: 5 },
    { icon: 'lock', id: 5 },
  ];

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

  constructor(
    private router: Router,
    private usrSvc: UsersService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private authSvc: AuthService,
    private rolesSvc: RolesService,
    private gnralSrv: GeneralhttpService
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(6)]],
      lastname: ['', [Validators.required, Validators.minLength(6)]],
      typeDocument: ['', Validators.required],
      numdDocumento: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern('^[0-9]*$'),
        ],
      ],
      locateexpidition: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      NewPassword: [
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
      ],
      id: ['', Validators.nullValidator],
    });

    this.updatePasswordForm = this.fb.group({
      NewPassword: [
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
      ],
    });
  }

  ngOnInit() {
    this.getAllUser();
    this.getTypeDocuments();
    this.getCities();
    this.getRoles();
  }

  getAllUser() {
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
            idUsuario: element.idUsuario,
            locateexpidition: element.idCiudad,
            idTipoDocumento: element.idTipoDocumento,
          };
        });
        console.log(this.data);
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

  getRoles() {
    this.rolesSvc.getRoles().subscribe((data: responseRoles) => {
      if (data.result) {
        this.dataRoles = data.result.map((element) => {
          return { descripcion: element.descripcion.trim(), id: element.idRol };
        });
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
    console.log(actionElement);
    this.userSelect = actionElement.element;
    if (Action.read === actionElement.action) {
      this.openDialogCustom(
        actionElement.element.descripcion,
        actionElement.element.descripcion
      );
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.userForm.patchValue({
        name: actionElement.element.nombres,
        lastname: actionElement.element.apellidos,
        typeDocument: actionElement.element.idTipoDocumento,
        numdDocumento: actionElement.element.numeroDocumento,
        locateexpidition: actionElement.element.idCiudad,
        email: actionElement.element.correoElectronico,
      });
      this.title =
        actionElement.element.nombres + ' ' + actionElement.element.apellidos;

      this.openDialogWithTemplate(this.editTemplate, '600px', '600px');
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate);
    } else if (Action.lock === actionElement.action) {
      this.openDialogWithTemplate(this.blockUserTemplate, '600px', '600px');
    } else if (Action.lock === actionElement.action) {
      if (this.userSelect.activate) {
        this.textoDialog = '¿Está seguro que desea desactivar el usuario?';
        this.descripDialog = 'Una vez que desactives el usuario';
    } else {
      this.textoDialog = '¿Está seguro que desea activar el usuario?';
      this.descripDialog = 'Tenga en cuenta que una vez haya activado el permiso';
  }
    this.openDialogWithTemplate(this.blockUserTemplate, '400px', '400px');
    }
  }

  createUser() {
    this.userForm.reset();
    this.action = 'Crear';
    this.title = '';
    this.openDialogWithTemplate(this.editTemplate, '600px', '600px');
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

    const objRequestRegister = {
      idUsuario: 0,
      fechaRegistro: formattedDate,
      nombres: this.userForm.value.name,
      apellidos: this.userForm.value.lastname,
      idTipoDocumento: this.userForm.value.typeDocument,
      numeroDocumento: this.userForm.value.numdDocumento,
      correoElectronico: this.userForm.value.email,
      idCiudad: this.userForm.value.locateexpidition,
      estado: 0,
      descEstado: 'string',
      autorizoCorreo: 0,
      autorizoTratamiento: 0,
      validado: 0,
      contraseña: '12345678',
      idOrganizacion: 0,
      messages: 'mensajw',
      isSuccess: true,
    };
    if (this.action == 'Crear' && this.userForm.valid) {
      this.authSvc.register(objRequestRegister).subscribe((data: any) => {
        if (data['isSuccess']) {
          alert('Usuario creado exitosamente');
          this.getAllUser();
          this.showMsg('Usuario creado correctamente', 'success', 'success');
        } else {
          this.showMsg(
            'Ha ocurrido un error por favor intenta mas tarde',
            'error',
            'error'
          );
        }
      });
    } else if (this.action == 'Editar' && this.userForm.valid) {
      this.authSvc.editUser(objRequestRegister).subscribe((data: any) => {
        if (data['isSuccess']) {
          alert('Usuario creado exitosamente');
          this.getAllUser();
          this.showMsg('Usuario creado correctamente', 'success', 'success');
        } else {
          this.showMsg(
            'Ha ocurrido un error por favor intenta mas tarde',
            'error',
            'error'
          );
        }
      });
    }
  }

  blockUser(){

  }

  deleteUser() {}

  showMsg(message: string, action: string, panelClass: string) {
    this.message = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }

  openChangePassword() {
    this.openDialogWithTemplate(this.editPasswordTemplate);
  }

  updatePassword() {
    const now = new Date();
    const formattedDate = now.toISOString();

    console.log(
      'Formulario válido:',
      formattedDate,
      this.updatePasswordForm.value
    );

    const objRequestRegister: requestChangePassword = {
      newPassword: this.updatePasswordForm.value.NewPassword,
      reNewPasword: this.updatePasswordForm.value.RepetNewPassword,
      idUsuario: 0,
    };

    if (this.updatePasswordForm.valid) {
      this.authSvc
        .changePasswor_firstLogin(objRequestRegister)
        .subscribe((data: any) => {
          console.log(data);
          if (data['isSuccess']) {
            alert('Tu clave se ha actualizado exitosamente');
          } else {
            alert(data['messages']);
          }
        });
    }
  }

  activarDesactivarUser(){

  }

  editUser(){
    const dataUser = {
      "idUsuario": 0,
      "fechaRegistro": "2023-11-20T18:54:30.028Z",
      "nombres": "string",
      "apellidos": "string",
      "idTipoDocumento": 0,
      "numeroDocumento": 0,
      "correoElectronico": "string",
      "idCiudad": 0,
      "estado": 0,
      "descEstado": "string",
      "autorizoCorreo": 0,
      "autorizoTratamiento": 0,
      "validado": 0,
      "contraseña": "string",
      "idOrganizacion": 0,
      "imagen": "string",
      "messages": "string",
      "isSuccess": true
    }
    this.usrSvc.editUser(dataUser).subscribe();
  }




}
