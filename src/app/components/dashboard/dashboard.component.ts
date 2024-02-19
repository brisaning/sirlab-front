import { Component } from '@angular/core';
import { menuInterface } from 'src/app/core/models/layaots.model';
import { mainMenu } from 'src/app/core/const/layaout';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent {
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
      /* {
        title: 'Autorización',
        path: '/auth',
        icon: 'home',
      },
      {
        title: 'Acreditación',
        path: '/roles',
        icon: 'contact_mail',
      },*/
      /*{
        title: 'Parámetros',
        path: '/dashboard/parametros',
        icon: 'settings',
      }, */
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
      }
    ],
  };

  menuRole = 'dashboard';
  menuSelect: menuInterface[] = [];

  constructor() {
    // Verificar si menuRole es una clave válida en el objeto menu
    if (this.menu.hasOwnProperty(this.menuRole)) {
      // Obtener el array en la posición de menuRole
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
