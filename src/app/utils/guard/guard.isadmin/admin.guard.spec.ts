import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { authsState } from 'src/app/state/auth/auth.state';
import { LogoutAction } from 'src/app/state/auth/auth.actions'; // Importa las acciones necesarias

@Injectable({
  providedIn: 'root'
})
export class AuthGuardIsAdmin implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
      const isAuthenticated= this.store.selectSnapshot(authsState);

      // Asegúrate de que la propiedad sea "accessRol" (corregido de "accessRole")
      if (isAuthenticated?.accessRole) {
        return true;
      } else {
        // En caso de no ser administrador, puedes redirigir a una página de acceso denegado
        // o a la página de inicio de sesión, según tus necesidades.
        this.router.navigate(['/dashboard/']);
        return false;
      }
  }
}
