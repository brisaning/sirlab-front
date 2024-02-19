import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from './services/auth/auth.service';
import { Router } from '@angular/router';
import { SnackbarService } from './shared/snackbar/snackbar.service';
import { DialogService } from './shared/dialogCustom/dialog.service';
import { DialogCustomWithTemplateComponent } from './shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'sirlab';
  
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private route: Router,
    private authService: AuthService,
    private snackbarService: SnackbarService,
    private dialogService: DialogService) {

  }

  ngOnInit() {
    // Suscribe al observable para manejar el cierre de sesión
    this.authService.observeInactivityTimer().subscribe(() => {
      this.authService.logout();
      this.route.navigate(['/auth/login']);
      this.snackbarService.open('La sessión se ha cerrado por falta de actividad.', 'Advertencia', 'warning');
      this.closeDialog();
    });
  }

  @HostListener('document:mousemove', ['$event'])
  @HostListener('document:keypress', ['$event'])
  handleActivity(event: Event) {
    this.authService.resetInactivityTimer();
  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }
}
