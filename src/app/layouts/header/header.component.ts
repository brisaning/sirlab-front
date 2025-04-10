import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthService } from 'src/app/services/auth/auth.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { authsState } from 'src/app/state/auth/auth.state';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  title = 'app';
  isAdmin: boolean = false;
  
  constructor(
    private solicitudesSrv: SolicitudesService,
    private store: Store,
    private router: Router
  ) {
    const isAuthenticated = this.store.selectSnapshot(authsState);
    let rols = isAuthenticated.result?.rols;
    if (rols) {
      const adminObjects = rols.filter(
        (rol: { descripcion: string | string[] }) =>
          rol.descripcion.includes('Administrador')
      );

      if (adminObjects.length > 0) {
        this.isAdmin = true;
      }
    }
  }

  public onToggleSidenav = () => {};

  ruterPage(item:string){
    
    this.solicitudesSrv.setIdSolicitud(0);
    this.solicitudesSrv.setCurrentStep(1);
    this.solicitudesSrv.setStepFinish(1);

    if (item=='acreditacion') {
      sessionStorage.setItem('origen', 'crearSolicitud');
      this.router.navigate(['/dashboardOEC/acreditacion/crearSolicitud/0']);
    } else if (item=='autorizacion') {
      sessionStorage.setItem('origen', 'crearSolicitud');
      this.router.navigate(['/dashboardOEC/autorizacion/crearSolicitud/0']);
    }
  }
}
