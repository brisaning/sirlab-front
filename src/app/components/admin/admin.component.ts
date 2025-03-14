import { Component } from '@angular/core';
import { menuInterface } from 'src/app/core/models/layaots.model';
import { mainMenu } from 'src/app/core/const/layaout';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent {
  mainMenu: menuInterface[] = mainMenu;
  menu: { [key: string]: menuInterface[] } = {
    'admin': [
      {
        title: "Módulos",
        path: "modules",
        icon: "dashboard"
      },
      {
        title: "Permisos",
        path: "permissions",
        icon: "lock"
      },
      {
        title: "Roles",
        path: "roles",
        icon: "supervisor_account"
      },
      {
        title: "Usuarios",
        path: "users",
        icon: "person"
      },
      {
        title: "Parámetros",
        path: "parametros",
        icon: "vertical_split"
      },
      {
        title: "Gestión documental",
        path: "/dashboard",
        icon: "folder"
      },
      {
        title: "Parametrizacion",
        path: "parametrizacion",
        icon: "local_atm"
      },
      {
        title: "Módulo especialidades",
        path: "modulo-especialidades",
        icon: "supervised_user_circle"
      },
      {
        title: "Desistimiento voluntario",
        path: "desistimiento-voluntario",
        icon: "highlight_off"
      }
    ],
    'dashboard': [
      {
        title: "Autorización",
        path: "/auth",
        icon: "home"
      },
      {
        title: "Acreditación",
        path: "/roles",
        icon: "home"
      }
    ]
  };

  menuRole = 'admin';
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
      console.error(`menuRole "${this.menuRole}" no es una clave válida en menu.`);
      // Puedes realizar alguna acción alternativa o asignar un valor predeterminado aquí.
    }
  }
}
