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
export class OecGuard {
  constructor(private store: Store, private router: Router) {}

  canActivate: CanActivateFn = (
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean => {
    const isAuthenticated = this.store.selectSnapshot(authsState);
    //console.log(isAuthenticated);
    let rols = isAuthenticated.result.rols;
    let adminObjects = [];
    if (rols) {
        adminObjects = rols.filter((rol: { descripcion: string | string[]; }) => rol.descripcion.includes('OEC'));
    }
    console.log(adminObjects)
    if (!rols) {
      this.router.navigate(['/auth/login/']);
      return false;
    }
    if (adminObjects.length > 0) {
      return true;
    } else {
      this.router.navigate(['/dashboard/']);
      return false;
    }
  };
}
