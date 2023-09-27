import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { Store } from '@ngrx/store';
import * as AuthSelectors from '../../core/states/auth/auth.selectors';
import { take } from 'rxjs/operators'; // Importa 'take' para tomar un valor del observable

@Directive({
  selector: '[appRole]'
})
export class RoleDirective {
  @Input() set appRole(requiredRole: string) {
    let userInfo$ = this.store.select(AuthSelectors.selectUserInfo);

    // Suscribe al observable para obtener la información del usuario
    userInfo$.pipe(take(1)).subscribe(userInfo => {
      // Obtiene el rol del usuario del objeto userInfo
      const userRole = userInfo.accessRole;

      // Lógica para verificar el rol del usuario actual
      if (userRole === requiredRole) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      } else {
        this.viewContainer.clear();
      }
    });
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private store: Store
  ) {}
}
