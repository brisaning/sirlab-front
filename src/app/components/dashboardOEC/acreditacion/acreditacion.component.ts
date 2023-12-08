import { Component } from '@angular/core';
import { DataService } from 'src/app/services/common/data.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-acreditacion',
  templateUrl: './acreditacion.component.html',
  styleUrls: ['./acreditacion.component.scss']
})
export class AcreditacionComponent {

  constructor(
    private solicitudesSrv: SolicitudesService,
    private dataService: DataService) {

  }


  currentStep= 3;

  isFormValid = false;

  ngOnInit() {
    this.dataService.getSharedData().subscribe((data) => {
      if (data === 'step1_complete') {
      }
    });
    this.solicitudesSrv.getFormValidity().subscribe(validity => {
      this.isFormValid = validity;
    });
  }

  atras() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    }
  }

  siguiente() {
    if (this.currentStep < 8 && this.isFormValid) {
      this.currentStep++;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    } else {
      alert('eror');
    }
  }
}
