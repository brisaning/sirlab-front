import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'sirlab';

  constructor(
    private route: Router,
    private authService : AuthService){

  }

  ngOnInit() {
    // Suscribe al observable para manejar el cierre de sesión
    this.authService.observeInactivityTimer().subscribe(() => {
      // Lógica de cierre de sesión aquí
      this.authService.logout();
      this.route.navigate(['/auth/login']);
    });
  }
}
