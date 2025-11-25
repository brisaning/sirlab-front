import { Component } from '@angular/core';
import { menuInterface } from 'src/app/core/models/layaots.model';
import { mainMenu } from 'src/app/core/const/layaout';
import { authsState } from 'src/app/state/auth/auth.state';
import { Store } from '@ngxs/store';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
  AuthUserState = this.store.selectSnapshot(authsState);
  mainMenu: menuInterface[] = mainMenu;
  menu: { [key: string]: menuInterface[] } = {
    admin: [
      {
        title: 'Módulos',
        path: 'modules',
        icon: 'home',
      },
      {
        title: 'Permisos',
        path: 'permissions',
        icon: 'home',
      },
      {
        title: 'Roles',
        path: 'roles',
        icon: 'home',
      },
      {
        title: 'Usuarios',
        path: 'users',
        icon: 'home',
      },
      {
        title: 'Parametrìcas',
        path: 'parametrics',
        icon: 'home',
      },
    ],
    dashboard: [
      {
        title: 'Gestión Documental',
        path: '/dashboard/gestion-documental',
        icon: 'folder_open',
      },
      {
        title: 'Agenda',
        path: '/dashboard/agenda',
        icon: 'calendar_month',
      },
      {
        title: 'Adm. grupo de acreditación',
        path: '/dashboard/adm-grupo-acreditacion',
        icon: 'badge',
      },
    ],
  };

  menuRole = 'dashboard';
  menuSelect: menuInterface[] = [];

  constructor(
    private store: Store,
  ) {
    // Verificar si menuRole es una clave válida en el objeto menu
    if (this.menu.hasOwnProperty(this.menuRole)) {
      // Obtener el array en la posición de menuRole
      let User = this.AuthUserState.result;

      if (User != null) {
        if (User.rols.some((rol: any) =>
          rol.descripcion.trim() === "Administrador"
        )) {
          this.menu[this.menuRole].push({
            title: 'Administración',
            path: '/admin',
            icon: 'arrow_back',
          });
        }
      }
      this.menuSelect = this.menu[this.menuRole];
      // Realizar un filtrado (por ejemplo, eliminar elementos con título "Módulos")
      //this.menuSelect = this.menuSelect.filter(item => item.title !== "Módulos");
    } else {
      // Manejo de error en caso de que menuRole no sea válido
      console.error(
        `menuRole "${this.menuRole}" no es una clave válida en menu.`
      );
      // Puedes realizar alguna acción alternativa o asignar un valor predeterminado aquí.
    }
  }
}
