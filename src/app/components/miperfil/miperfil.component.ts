import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidatorFn, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { reponseAuth } from 'src/app/core/models/auth.model';
import { Cities, Item } from 'src/app/core/models/general.model';
import { AuthService } from 'src/app/services/auth/auth.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';
@Component({
  selector: 'app-miperfil',
  templateUrl: './miperfil.component.html',
  styleUrls: ['./miperfil.component.scss']
})
export class MiperfilComponent implements OnInit {

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  @ViewChild('editPassword', { static: true })
  editPasswordTemplate!: TemplateRef<any>;

  dataUser!: reponseAuth;
  userForm: FormGroup;
  updatePasswordForm: FormGroup;

  typeDocumentList: Item[] = [];
  locateexpiditionList: Cities[] = [];
  ciudadExpedicion = '';
  menuUserTipo='';

  viewPass = false;
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;
  
  constructor(
    private store: Store,
    private fb: FormBuilder,
    private authSvc: AuthService,
    private dialogService: DialogService,
    private snackbarService: SnackbarService,
    private route: Router,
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
            this.noNumbersValidator(),
            this.noSpecialCharsValidator()
          ],
        ],
        lastname: [
          '',
          [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(50),
            this.noNumbersValidator(),
            this.noSpecialCharsValidator()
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
        email: ['', [Validators.required]],
      });
  
      this.updatePasswordForm = this.fb.group({
        email: ['', [Validators.required]],
      });
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);
      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit(): void {
    this.getData();
  }

  getData(){
    const isAuthenticated = this.store.selectSnapshot(authsState);
    let rols = isAuthenticated.result.rols;
    const adminObjects = rols.filter(
      (rol: { descripcion: string | string[] }) =>
        rol.descripcion.includes('Administrador')
    );

    const OECObjects = rols.filter(
      (rol: { descripcion: string | string[] }) =>
        rol.descripcion.includes('OEC')
    );  

    if (adminObjects.length > 0) {
      this.menuUserTipo = 'Admin';
    }
    if (OECObjects.length > 0) {
      this.menuUserTipo = 'OEC';
    }
    if (adminObjects.length == 0 && OECObjects.length == 0) {
      this.menuUserTipo = 'GestionDoc';
    }

    this.dataUser = isAuthenticated.result
    this.getTypeDocuments();
    this.getCities();
    this.getInfoPerfil();
  }

  getTypeDocuments() {
    this.authSvc.getTypeDocument().subscribe((data) => {
      if (data !== undefined) {
        console.log(data);
        this.typeDocumentList = data;
      } 
    });
  }

  getCities() {
    this.gnralSrv.getTypeCities().subscribe((data) => {
      if (data !== undefined) {
        //console.log(data);
        this.locateexpiditionList = data;
        
        const ciudadExpedicion:any = this.locateexpiditionList.find(ciudad => ciudad.idCiudad === this.dataUser.idCiudad);
        this.ciudadExpedicion = ciudadExpedicion.nombre;
      } else {
      }
    });
  }

  getInfoPerfil() {
    this.authSvc.getInfoPerfil(this.dataUser.idUser).subscribe((data: any) => {
      if (data !== undefined) {
        console.log('dataaa', data);
        this.dataUser = data;
      }
    });
  }
  

  noNumbersValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const forbidden = /[0-9]/.test(control.value);
      return forbidden ? { 'noNumbers': { value: control.value } } : null;
    };
  }


  openModalEdit(){
    this.userForm.patchValue({
      name: this.dataUser.nombres.trimEnd(),
      lastname: this.dataUser.apellidos.trimEnd(),
      typeDocument: this.dataUser.idTipoDocumento,
      numdDocumento: this.dataUser.numeroDocumento,
      locateexpidition: this.dataUser.idCiudad,
      email: this.dataUser.correoElectronico,
      id: this.dataUser.idUser
    })
    this.openDialogWithTemplate(this.editTemplate, '500px', '600px');
  }

  openModalChangePassword(){
    this.updatePasswordForm.patchValue({
      email: this.dataUser.correoElectronico
    })
    this.openDialogWithTemplate(this.editPasswordTemplate, '400px', '400px');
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
  }

  editUserSubmit(){
    const now = new Date();
    const formattedDate = now.toISOString();
    let objRequestRegister = {
      idUsuario: this.userForm.value.id,
      fechaRegistro: formattedDate,
      nombres: this.userForm.value.name,
      apellidos: this.userForm.value.lastname,
      idTipoDocumento: this.userForm.value.typeDocument,
      numeroDocumento: this.userForm.value.numdDocumento,
      correoElectronico: this.userForm.value.email,
      idCiudad: this.userForm.value.locateexpidition,
      DescEstado: 'Activo',
      estado: 1,
      messages: 'editar usuario',
      isSuccess: true,
      contraseña: 'x',
    };
    console.log(objRequestRegister);
    this.authSvc.editUser(objRequestRegister).subscribe((data: any) => {
      if (data['isSuccess']) {
        //this.authSvc.saveStorageUser(data.result);
        this.getData();
        this.snackbarService.open(data.messages, 'Correcto', 'success');
      } else {
        this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
      }
      this.closeDialog();
    });
  }

  updatePassword(){
    if (this.updatePasswordForm.valid) {
      this.authSvc.remenber(this.updatePasswordForm.value.email).subscribe(
        (data: any)=>{
          if (data['isSuccess']) {
          this.snackbarService.open(data.messages, 'Correcto', 'success');
            this.closeDialog();
            this.route.navigate(['/updatePassword'])
          } else  {
            this.snackbarService.open('Ha ocurrido un error, por favor intenta más tarde', 'Error', 'error');
          }
          this.closeDialog();
        }
        )
    }
  }

  changeViewPassword(){
    this.viewPass = this.viewPass? false: true;
  }
  
  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }
}
