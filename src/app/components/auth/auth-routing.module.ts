import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthComponent } from './auth.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { PreregisterComponent } from './preregister/preregister.component';
import { UpdatepasswordComponent } from './updatepassword/updatepassword.component';

const routes: Routes = [
  {
    path: '',
    component: AuthComponent,
    children : [
      { path: '', component: LoginComponent },
      { path: 'login', component: LoginComponent },
      { path: 'preregister', component: PreregisterComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'ForgotPassword', component: ForgotPasswordComponent},
      { path: 'updatePassword', component: UpdatepasswordComponent },
    ]
  },

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
