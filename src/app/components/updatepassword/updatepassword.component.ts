import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { GeneralhttpService } from 'src/app/services/generalhttp/generalhttp.service';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';

import {
  FormGroup,
  FormBuilder,
  Validators,
  FormControl,
  AbstractControl,
} from '@angular/forms';
import { Router } from '@angular/router';
import { requestChangePassword } from 'src/app/core/models/auth.model';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-updatepassword',
  templateUrl: './updatepassword.component.html',
  styleUrls: ['./updatepassword.component.scss'],
})
export class UpdatepasswordComponent {
  updatePasswordForm: FormGroup;
  typeDocument = new FormControl('');
  locateexpidition = new FormControl('');

  AuthUserState = this.store.selectSnapshot(authsState);

  emailInit = '';
  idUser = 0;
  coincidirPassword = true;

  viewPass1 = false;
  viewPass2 = false;
  viewPass3 = false;

  constructor(
    private authSvc: AuthService,
    private gnralSrv: GeneralhttpService,
    private route: Router,
    private fb: FormBuilder,
    private snackbarService: SnackbarService,
    private store: Store,
    private router: Router
  ) {
    this.updatePasswordForm = this.fb.group({
      NowPassword: ['', [Validators.required]],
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

  ngOnInit() {
    console.log(this.AuthUserState);
    this.idUser = this.AuthUserState.result?.idUser;
    if (!this.idUser) {
      this.router.navigate(['/auth/login/']);
    }
  }

  validatePassword(){
    if (this.updatePasswordForm.value.NewPassword === this.updatePasswordForm.value.RepetNewPassword ) {
      this.coincidirPassword = true;
    } else {
      this.coincidirPassword = false;
    }
  }

  changeViewPassword(itemSelect:number){
    switch (itemSelect) {
      case 1:
        this.viewPass1 = this.viewPass1? false: true;
        break;

      case 2:
        this.viewPass2 = this.viewPass2? false: true;
        break;
    
      case 3:
        this.viewPass3 = this.viewPass3? false: true;
        break;
    }
    
  }


  onSubmit() {
    const now = new Date();
    const formattedDate = now.toISOString();

    console.log(
      'Formulario válido:',
      formattedDate,
      this.updatePasswordForm.value
    );

    const objRequestRegister: requestChangePassword = {
      idUsuario: this.idUser,
      password: this.updatePasswordForm.value.NowPassword,
      newPassword: this.updatePasswordForm.value.NewPassword,
      reNewPasword: this.updatePasswordForm.value.RepetNewPassword,
    };

    if (
      this.updatePasswordForm.value.NewPassword !==
      this.updatePasswordForm.value.RepetNewPassword
    ) {
      this.coincidirPassword = false;
    } else {
      this.coincidirPassword = true;
    }

    if (this.updatePasswordForm.valid) {

       this.authSvc
          .changePasswor_firstLogin(objRequestRegister)
          .subscribe((data: any) => {
            console.log(data);
            if (data['isSuccess']) {
              this.snackbarService.open('Tu clave se ha actualizado exitosamente', 'Correcto', 'success');
              this.router.navigate(['/auth/login/']);
            } else {
              this.snackbarService.open(data.messages, 'Error', 'error');
            }
          });

    }
  }
}
