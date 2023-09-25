import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { requestLoginForm } from '../../../core/models/auth.model'; // Importa la interfaz del modelo

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  credentials: UserCredentials = {
    username: '',
    password: '',
  };

  constructor(private authSvc: AuthService, private route: Router) {}

  loginForm = new FormGroup({
    username: new FormControl('', Validators.required),
    password: new FormControl('', Validators.required)
  });

  ngOnInit() {}

  login(): void {

  }
}
