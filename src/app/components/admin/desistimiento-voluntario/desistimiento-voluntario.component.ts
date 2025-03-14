import { ChangeDetectorRef, Component, ElementRef, ViewChild } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SalarioMinimo, TerminosCondiciones } from "src/app/services/admin/parametrizacion/parametrizacion.model";
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-permissions',
  templateUrl: './desistimiento-voluntario.component.html',
  styleUrls: ['./desistimiento-voluntario.component.scss'],
})
export class DesistimientoVoluntarioComponent {

    desistimientoForm: FormGroup;
    errorMessage: string = "";
    successMessage: string = "";
    selected!: Date | null;

  constructor(private fb: FormBuilder) {
    this.desistimientoForm = this.fb.group({
      motivo: ["", Validators.required],
      fechaSolicitud: ["", Validators.required],
      archivo: [null, Validators.required],
      confirmacion: [false, Validators.requiredTrue]
    });
  }

    ngOnInit() {

  }

  enviarDesistimiento() {
    if (this.desistimientoForm.valid) {
      this.successMessage = "Solicitud de desistimiento enviada correctamente.";
      this.errorMessage = "";
      this.desistimientoForm.reset();
    } else {
      this.errorMessage = "Por favor, complete todos los campos correctamente.";
      this.successMessage = "";
    }

}

}