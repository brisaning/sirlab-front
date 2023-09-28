import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { Observable } from 'rxjs';
import { LoginAction } from '../../state/auth.actions';
import { animate } from '@angular/animations';
import { authsState } from 'src/app/state/auth.state';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private store: Store, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
      const isAuthenticated = this.store.selectSnapshot(authsState);
    console.log('isAuthenticatedisAuthenticatedisAuthenticated', isAuthenticated);
    if (isAuthenticated?.accessRole) {
      return true;
    } else {
      this.router.navigate(['/auth/login/']);
      return false;
    }
  }
}
