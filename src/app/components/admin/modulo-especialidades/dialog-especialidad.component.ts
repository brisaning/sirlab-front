import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: 'app-dialog-especialidad',
  template: `
    <h2 mat-dialog-title>{{ data ? 'Editar Especialidad' : 'Nueva Especialidad' }}</h2>
    <div mat-dialog-content>
      <form [formGroup]="especialidadForm">
        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>Nombre</mat-label>
          <input matInput formControlName="nombre">
          <mat-error *ngIf="especialidadForm.get('nombre')?.invalid">
            Nombre requerido (mín. 3 caracteres)
          </mat-error>
        </mat-form-field>
      </form>
    </div>
    <div mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancelar</button>
      <button mat-button color="primary" (click)="onSave()" [disabled]="especialidadForm.invalid">
        Guardar
      </button>
    </div>
  `
})
export class DialogEspecialidadComponent {
  especialidadForm: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<DialogEspecialidadComponent>,
    private fb: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.especialidadForm = this.fb.group({
      nombre: [data?.nombre || '', [Validators.required, Validators.minLength(3)]]
    });
  }

  onSave(): void {
    if (this.especialidadForm.valid) {
      this.dialogRef.close({ ...this.data, ...this.especialidadForm.value });
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
