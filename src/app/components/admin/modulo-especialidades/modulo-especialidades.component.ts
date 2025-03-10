import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DialogEspecialidadComponent } from './dialog-especialidad.component';

@Component({
  selector: 'app-especialidades',
  templateUrl: './modulo-especialidades.component.html',
  styleUrls: ['./modulo-especialidades.component.scss']
})
export class ModuloEspecialidadesComponent implements OnInit {
    especialidades: any[] = [];
    displayedColumns: string[] = ['nombre', 'acciones'];
  
    constructor(
      private dialog: MatDialog,
      private snackBar: MatSnackBar
    ) {}
  
    ngOnInit(): void {
      this.cargarEspecialidadesMock();
    }
  
    /**
     * Carga especialidades con datos simulados (mock).
     */
    cargarEspecialidadesMock(): void {
      this.especialidades = [
        { id: 1, nombre: 'Cardiología' },
        { id: 2, nombre: 'Neurología' },
        { id: 3, nombre: 'Pediatría' }
      ];
    }
  
    /**
     * Abre el diálogo para agregar o editar una especialidad.
     * @param especialidad - Objeto especialidad (opcional para edición)
     */
    openDialog(especialidad: any = null): void {
      const dialogRef = this.dialog.open(DialogEspecialidadComponent, {
        width: '300px',
        data: especialidad
      });
  
      dialogRef.afterClosed().subscribe((result) => {
        if (result) {
          this.guardarEspecialidad(result);
        }
      });
    }
  
    /**
     * Agrega o actualiza una especialidad en la lista.
     * @param especialidad - Objeto especialidad
     */
    guardarEspecialidad(especialidad: any): void {
      if (especialidad.id) {
        const index = this.especialidades.findIndex(e => e.id === especialidad.id);
        if (index !== -1) {
          this.especialidades[index] = especialidad;
          this.mostrarMensaje('Especialidad actualizada correctamente', 'success');
        }
      } else {
        especialidad.id = this.generarId();
        this.especialidades.push(especialidad);
        this.mostrarMensaje('Especialidad agregada correctamente', 'success');
      }
    }
  
    generarId(): number {
      return this.especialidades.length > 0
        ? Math.max(...this.especialidades.map(e => e.id)) + 1
        : 1;
    }
  
    eliminarEspecialidad(id: number): void {
      if (confirm('¿Estás seguro de eliminar esta especialidad?')) {
        this.especialidades = this.especialidades.filter(e => e.id !== id);
        this.mostrarMensaje('Especialidad eliminada correctamente', 'success');
      }
    }
  
    mostrarMensaje(mensaje: string, tipo: string): void {
      this.snackBar.open(mensaje, 'Cerrar', {
        duration: 3000,
        panelClass: [tipo]
      });
    }
}
