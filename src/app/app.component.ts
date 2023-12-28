import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from './services/auth/auth.service';
import { Router } from '@angular/router';
import { SnackbarService } from './shared/snackbar/snackbar.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'sirlab';

  constructor(
    private route: Router,
    private authService: AuthService,
    private snackbarService: SnackbarService,) {

  }

  ngOnInit() {
    // Suscribe al observable para manejar el cierre de sesión
    this.authService.observeInactivityTimer().subscribe(() => {
      this.authService.logout();
      this.route.navigate(['/auth/login']);
      this.snackbarService.open('La sessión se ha cerrado por falta de actividad.', 'Advertencia', 'warning');
    });
  }


  @HostListener('document:mousemove', ['$event'])
  @HostListener('document:keypress', ['$event'])
  handleActivity(event: Event) {
    this.authService.resetInactivityTimer();
  }
}
