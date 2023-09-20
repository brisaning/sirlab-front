import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';
import { MockDataService } from 'src/app/services/mock/mock-data.service';

@Directive({
  selector: '[appRole]'
})
export class RoleDirective {
  @Input() set appRole(requiredRole: string) {

    let user = this.mockdata.getMockData;
    // Lógica para verificar el rol del usuario actual
    const userRole = 'usuario'; // Reemplaza esto con la lógica real para obtener el rol del usuario

    if (userRole === requiredRole) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private mockdata: MockDataService
  ) {}
}
