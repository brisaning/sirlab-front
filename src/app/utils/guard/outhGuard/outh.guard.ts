import { Injectable } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  RouterStateSnapshot,
  Router,
  CanActivateFn,
} from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { authsState } from 'src/app/state/auth/auth.state';

@Injectable({
  providedIn: 'root',
})
export class OuthGuard {
  constructor(private store: Store, private router: Router) {}

  canActivate: CanActivateFn = (
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean => {
    const isAuthenticated = this.store.selectSnapshot(authsState);

    const origin = next.data['origin'];
    console.log(origin, isAuthenticated?.isSuccess , isAuthenticated?.result);

    let rols = isAuthenticated?.result?.rols;
    let adminObjects = [];
    if (rols) {
        adminObjects = rols.filter((rol: { descripcion: string | string[]; }) => rol.descripcion.includes('Administrador'));
    }

    if (isAuthenticated?.isSuccess) {
      if (adminObjects.length > 0) {
        this.router.navigate(['/admin']);
      } else {
        this.router.navigate(['/dashboardOEC']);
      }
      return false
    }
    else {
      return true
    }



  };
}
