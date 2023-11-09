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
  responsegetAllUser,
  showTableUsers,
} from 'src/app/core/models/admin.model';
import {
  headetTable,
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

  header: headetTable[] = [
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
    userName: '',
  };

  title: string = '';
  action: string = '';

  data: showTableUsers[] = [];
  dataStatic: showTableUsers[] = [];
  actions: actionTable[] = [
    { icon: 'edit', id: 2 },
    { icon: 'verified_user', id: 7 },
    { icon: 'lock', id: 5 },
  ];

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  userForm: FormGroup;
  typeDocument = new FormControl('');
  locateexpidition = new FormControl('');

  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];

  message!: string;
  actionMessage!: string;
  panelClass!: string;

  constructor(
    private router: Router,
    private usrSvc: UsersService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private authSvc: AuthService,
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
  }

  ngOnInit() {
    this.getAllUser();
    this.getTypeDocuments();
    this.getCities();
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
      this.openDialogCustom(
        actionElement.element.descripcion,
        actionElement.element.descripcion
      );
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';

      this.userForm.patchValue({
        name: actionElement.element.descripcion,
        descripcion: actionElement.element.descripcion,
        permissionsList: [true, false, true],
        id: actionElement.element.id,
      });

      this.title = actionElement.element.descripcion;

      this.openDialogWithTemplate(this.editTemplate, '600px', '600px');
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate);
    }
  }

  createUser() {
    this.action = 'Crear';
    this.title = '';
    this.openDialogWithTemplate(this.editTemplate);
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
            this.showMsg('Ha ocurrido un error por favor intenta mas tarde', 'error', 'error');
          }
        });
    } else if (this.action == 'Crear' && this.userForm.valid) {
      this.authSvc.register(objRequestRegister).subscribe((data: any) => {
          if (data['isSuccess']) {
            alert('Usuario creado exitosamente');
            this.getAllUser();
            this.showMsg('Usuario creado correctamente', 'success', 'success');
          } else {
            this.showMsg('Ha ocurrido un error por favor intenta mas tarde', 'error', 'error');
          }
        });
    }
  }

  deleteUser() {}

  showMsg(message: string, action: string, panelClass: string) {
    this.message = message;
    this.action = action;
    this.panelClass = panelClass;

    this.cdr.detectChanges(); // Forzar una actualización del ciclo de detección de cambios

    this.snackbar.openSuccessSnackBar();
  }
}
