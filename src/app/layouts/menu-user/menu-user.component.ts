import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { AuthService } from 'src/app/services/auth/auth.service';

@Component({
  selector: 'app-menu-user',
  templateUrl: './menu-user.component.html',
  styleUrls: ['./menu-user.component.scss'],
})
export class MenuUserComponent {
  isAdmin: boolean = false;
  isDasboard: boolean =  false;
  shouldStopPropagation = true;
  nombre: string;
  isOec : boolean = false;

  constructor(
    private store: Store,
    private router: Router,
    private authSvc: AuthService
  ) {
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

    if (OECObjects.length > 0) {
      this.isOec = true;
    }

    if (adminObjects.length > 0) {
      this.isAdmin = true;
    }

    if (adminObjects.length == 0 && OECObjects.length == 0) {
      this.isDasboard = true;
    }

    this.nombre = isAuthenticated?.result?.nombres.toString() + ' ' + isAuthenticated?.result?.apellidos.toString();

  }

  preventTooltipClose(event: MouseEvent, show: boolean): void {
    if (show) {
      event.stopPropagation();
    }
    console.log(show);
  }

  RouterAdmin() {
    this.router.navigate(['/admin/']);
  }

  logout() {
    this.authSvc.logout();
    this.router.navigate(['/auth/login']);
  }
}
