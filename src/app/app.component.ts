import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from './services/auth/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'sirlab';
  
  constructor(
    private authService: AuthService,) {
  }

  ngOnInit() {
    // Suscribe al observable para manejar el cierre de sesión
    this.authService.observeInactivityTimer();
  }

  @HostListener('document:mousemove', ['$event'])
  @HostListener('document:keypress', ['$event'])
  handleActivity(event: Event) {
    this.authService.resetInactivityTimer();
  }
}
