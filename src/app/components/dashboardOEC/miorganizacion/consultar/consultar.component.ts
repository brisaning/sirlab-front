import { Component, Input, OnInit } from '@angular/core';
import { Store } from '@ngxs/store';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';
import { distinctUntilChanged } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';
import { Organizacion } from 'src/app/models/organizacion.interface';
import { ApiResponse } from 'src/app/core/models/solicitudes';

@Component({
  selector: 'app-consultar',
  templateUrl: './consultar.component.html',
  styleUrls: ['./consultar.component.scss']
})

export class ConsultarComponent {

  @Input() data!: Organizacion;
  @Input() newData!: any;
  @Input() repreData!: any;
  organizacion: any;
  representante: any;
  idSolicitud: string = '';
  currentStep = 1;
  isFormValid = false;
  btnFInalPaso1Valid = false;
  textoBtnAtras = 'ATRÁS';
  textBtnSiguiente = 'SIGUIENTE';
  tipoSolicitud = 3;

  //pasos:  identificacionOrgnismo - representanteLegal -PrevencioConflicto - seleccionMatrice - alcance - TalentoHumano - firmayEnvio

  tabs: { id: number, label: string, disabled: boolean }[] = [
    { id: 1, label: 'Identificación organismo de evaluación de la conformidad', disabled: false },
    { id: 2, label: 'Represente legal/ suplente o apoderado', disabled: true }
  ];

  tiposRepresentante = [
    {
      id: 1,
      name: 'Principal Titular',
    },
    {
      id: 2,
      name: 'Suplente',
    },
    {
      id: 3,
      name: 'Apoderado',
    },
  ];

  tipoRepresentante: string = '';

  constructor(
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private store: Store) {

    this.solicitudesSrv.setIdSolicitud(0);
    this.solicitudesSrv.setTipoSolicitud(3);
  }

  ngOnInit() {
    this.solicitudesSrv.getFormValidity().subscribe(validity => {
      this.isFormValid = validity;
    });
    this.solicitudesSrv.getbtnFInalPaso1().subscribe(validity => {
      this.btnFInalPaso1Valid = validity;
    });
    this.solicitudesSrv.getCurrentStep()
    .pipe(distinctUntilChanged())
    .subscribe(step => {
      this.currentStep = step;
    });

    this.obtenerOrganizacion();
  }

  async obtenerOrganizacion() {
    const isAuthenticated = this.store.selectSnapshot(authsState);
    const userId = isAuthenticated.result?.idUser;
  
    if (!userId) return;
  
    try {
      const response = await firstValueFrom(this.solicitudesSrv.ObtenerOrganizacion(userId)) as ApiResponse;
  
      const datos= response.result;
      this.data= datos as Organizacion;
      this.ObtenerRepresentanteOrganizacion();
    } catch (error) {
      console.error('Error fetching organization data:', error);
    }
  }

  ObtenerRepresentanteOrganizacion() {
    if (this.data.idOrganizacion === 0) {
      return;
    }

    this.solicitudesSrv.ObtenerRepresentanteOrganizacion(this.data.idOrganizacion).subscribe((resp: any) => {
      if (!resp.isSuccess) {
        this.snackbarService.open(resp.messages, 'Error', 'error');
        return;
      }

      this.representante = resp.result;
      console.log(this.representante);
      this.tipoRepresentante = this.tiposRepresentante.find(x => x.id === this.representante.idTipoRepresentante)?.name ?? '';
    });
  }

  downloadBase64File(base64: string) {
    if(!this.newData){
      return;
    }
  
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
  
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
  
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: "application/pdf" });
  
    // Create download link
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = 'solicitud-acreditacion.pdf'; // Set desired file name
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(blobUrl);
  }

  changeTab(idTab: number) {
    this.currentStep = idTab;
    this.tabs.forEach(tab => {
      tab.disabled = tab.id > this.currentStep + 1 || tab.id <= this.currentStep - 3;
    });
    this.textoBtnAtras = idTab == 1 ? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente = idTab == 7 ? 'FINALIZAR' : 'SIGUIENTE';
  }

  atras() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    }
    this.textoBtnAtras = this.currentStep == 1 ? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente = this.currentStep == 7 ? 'FINALIZAR' : 'SIGUIENTE';
  }

  siguiente() {
    if (this.currentStep < 7 && this.isFormValid) {
      this.currentStep++;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    } else {
      this.snackbarService.open('por favor diligencia el formulario para continuar', 'Error', 'error');
    }
    this.textoBtnAtras = this.currentStep == 1 ? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente = this.currentStep == 7 ? 'FINALIZAR' : 'SIGUIENTE';
  }
}
