// services/navigation.service.ts
import { Injectable } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { BreadcrumbService } from './breadcrumb-service.service';
import { Breadcrumb } from 'src/app/models/Breadcrumb';

@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  private BreadcrumbRoutes: Breadcrumb[] = [
    { label: 'Parámetros', url: 'admin/parametros', params: [] },
    {
      label: 'Matrices', url: 'admin/parametros-matrices',
      params: ['idParametro']
    },
    {
      label: 'Componentes', url: 'admin/parametros-componentes',
      params: ['idParametro', 'idParametroMatriz']
    },
    {
      label: 'Actividades', url: 'admin/parametros-actividades',
      params: ['idParametro', 'idParametroMatriz', 'idParametroComponente']
    },
    {
      label: 'Grupos', url: 'admin/parametros-grupos',
      params: ['idParametro', 'idParametroMatriz', 'idParametroComponente', "idParametroActividad"]
    },
    {
      label: 'Variables', url: 'admin/parametros-variables',
      params: ['idParametro', 'idParametroMatriz', 'idParametroComponente', "idParametroActividad", "idParametroGrupo"]
    },
    {
      label: 'Técnicas', url: 'admin/parametros-tecnica',
      params: ['idParametro', 'idParametroMatriz', 'idParametroComponente', "idParametroActividad", "idParametroGrupo", "idParametroVariable"]
    },
    {
      label: 'Métodos', url: 'admin/parametros-metodo',
      params: ['idParametro', 'idParametroMatriz', 'idParametroComponente', "idParametroActividad", "idParametroGrupo", "idParametroVariable", "idParametroTecnica"]
    },
  ]

  constructor(
    public breadcrumbService: BreadcrumbService,
    private router: Router
  ) { }

  // Método para actualizar breadcrumbs manualmente en cada componente
  updateBreadcrumbs(currentPath: string, params: any) {
    let breadcrumbs: Breadcrumb[] = [];
    let currentIndex = this.BreadcrumbRoutes.findIndex((c: Breadcrumb) => c.url == currentPath);

    if (currentIndex > 0) {
      for (let index = 0; index < (currentIndex + 1); index++) {
        let NewUrl = this.BreadcrumbRoutes[index].url;
        this.BreadcrumbRoutes[index].params?.forEach(item => {
          NewUrl += `/${params[item]}`;
        });
        let NewItem = { ...this.BreadcrumbRoutes[index] };
        NewItem.url = NewUrl;
        breadcrumbs.push(NewItem);
      }
    } else {
      breadcrumbs.push(this.BreadcrumbRoutes[0]);
    }

    this.breadcrumbService.setBreadcrumbs(breadcrumbs);
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  goBack() {
    const history = this.breadcrumbService.getHistory();
    if (history.length > 1) {
      const previousBreadcrumb = history[history.length - 2];
      this.router.navigate([previousBreadcrumb.url]);
      this.breadcrumbService.pop();
    } else {
      this.router.navigate(['admin/parametros']);
    }
  }
}