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
export class AuthGuard {
  constructor(private store: Store, private router: Router) {}

  canActivate: CanActivateFn = (
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean => {
    const isAuthenticated = this.store.selectSnapshot(authsState);

    const origin = next.data['origin'];
    console.log(origin, isAuthenticated?.isSuccess , isAuthenticated?.result);

    if (origin == 'indashboard') {
     if (isAuthenticated?.isSuccess && !isAuthenticated?.result.activo) {
        this.router.navigate(['/auth/updatePassword/']);
      }
      if (isAuthenticated?.isSuccess) {
        return true;
      } else {
        this.router.navigate(['/auth/login/']);
        return false;
      }
    } else {
      if (!isAuthenticated?.result?.activo) {
        return true;
      }
      if (isAuthenticated?.isSuccess && isAuthenticated?.result?.activo) {
        this.router.navigate(['/dashboard/']);
        return false;
      } else {
        return true;
      }
    }
  };
}
