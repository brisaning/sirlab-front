import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DialogEspecialidadComponent } from './dialog-especialidad.component';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

interface showTableEspecialidades {
  id?: number;
  nombre: string;
}

@Component({
  selector: 'app-especialidades',
  templateUrl: './modulo-especialidades.component.html',
  styleUrls: ['./modulo-especialidades.component.scss']
})
export class ModuloEspecialidadesComponent implements OnInit {
  title: string = '';
  action: string = '';

  header: headerTable[] = [
    { name: 'Nombre', descripcion: 'nombre' }
  ];

  data: showTableEspecialidades[] = [];

  actions: actionTable[] = [
    { icon: 'edit', id: 2, msg: 'Editar' },
    { icon: 'delete', id: 7, msg: 'Eliminar' }
  ];

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.cargarEspecialidades();
  }

  cargarEspecialidades(): void {
    const especialidadesGuardadas = localStorage.getItem('especialidades');
    if (especialidadesGuardadas) {
      this.data = JSON.parse(especialidadesGuardadas);
    } else {
      this.data = [
        { id: 1, nombre: 'Gestor Comercial' },
        { id: 2, nombre: 'Administrador Financiero' },
        { id: 3, nombre: 'Abogado' }
      ];
      this.guardarEnCache();
    }
  }

  handleAction(event: any): void {
    const { action, element } = event;
    if (action.id === 2) {
      this.openDialog(element);
    } else if (action.id === 7) {
      this.eliminarEspecialidad(element.id);
    }
  }

  openDialog(especialidad: showTableEspecialidades | null = null): void {
    const dialogRef = this.dialog.open(DialogEspecialidadComponent, {
      width: '300px',
      data: especialidad
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        if (result.id) {
          const index = this.data.findIndex(e => e.id === result.id);
          if (index !== -1) {
            this.data[index] = result;
            this.actualizarVista();
          }
        } else {
          result.id = this.generarId();
          this.data = [...this.data, result];
          this.actualizarVista();
        }
      }
    });
  }

  generarId(): number {
    return this.data.length > 0 ? Math.max(...this.data.map(e => e.id || 0)) + 1 : 1;
  }

  eliminarEspecialidad(id: number): void {
    if (confirm('¿Estás seguro de eliminar esta especialidad?')) {
      this.data = this.data.filter(e => e.id !== id);
      this.actualizarVista();
    }
  }

  private actualizarVista(): void {
    this.data = [...this.data];
    this.guardarEnCache();
  }

  private guardarEnCache(): void {
    localStorage.setItem('especialidades', JSON.stringify(this.data));
  }

  mostrarMensaje(mensaje: string, tipo: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 3000,
      panelClass: [tipo]
    });
  }
}
