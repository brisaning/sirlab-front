import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-acreditacion',
  templateUrl: './acreditacion.component.html',
  styleUrls: ['./acreditacion.component.scss']
})
export class AcreditacionComponent {

  idSolicitud:string = '';
  currentStep =1;
  isFormValid = false;
  btnFInalPaso1Valid = false;
  textoBtnAtras = 'ATRÁS';
  textBtnSiguiente = 'SIGUIENTE';
  tipoSolicitud = 1;
  stepFinish = 1;

  //pasos:  identificacionOrgnismo - representanteLegal -PrevencioConflicto - seleccionMatrice - alcance - TalentoHumano - firmayEnvio

  tabs: { id: number, label: string, disabled: boolean }[] = [
    { id: 1, label: 'Identificación organismo de evaluación de la conformidad', disabled: false },
    { id: 2, label: 'Represente legal/ suplente o apoderado', disabled: true },
    { id: 3, label: 'Información para prevenir posibles conflictos de interés', disabled: true },
    { id: 4, label: 'Selección de Matrices e inscripción de variables', disabled: true },
    { id: 5, label: 'Alcance', disabled: true },
    { id: 6, label: 'Talento humano', disabled: true },
    { id: 7, label: 'Firma y envio de la solicitud', disabled: true }
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute,) {
         this.routeActive.paramMap.subscribe((params) => {
            const idsol= params.get('idSolicitud')
            this.idSolicitud = idsol?idsol:'';
            if (this.idSolicitud !== '0') {
              this.solicitudesSrv.setIdSolicitud(parseInt(this.idSolicitud));
              this.getSolicitudById();
            } else {
              this.solicitudesSrv.setCurrentStep(1);
              this.solicitudesSrv.setStepFinish(1);
            }
          });

          this.solicitudesSrv.setTipoSolicitud(1);
  }

  ngOnInit() {
    this.solicitudesSrv.getFormValidity().subscribe(validity => {
      this.isFormValid = validity;
    });
    this.solicitudesSrv.getbtnFInalPaso1().subscribe(validity => {
      this.btnFInalPaso1Valid = validity;
    });
    this.solicitudesSrv.getCurrentStep().subscribe(step => {
      this.currentStep = step;
    });
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      this.stepFinish = step;
    })
  }

  getSolicitudById(){
   if (this.idSolicitud && this.idSolicitud!== '0' ) {
    let idSol = parseInt(this.idSolicitud);
    this.solicitudesSrv.getSolicitudAcreditacionById(idSol).subscribe((solicitud : any)=> {
      console.log(solicitud);
      if (solicitud.result.existe){
        this.solicitudesSrv.setIdSolicitud(parseInt(this.idSolicitud));
        let paso = this.eliminarDecimalesYConvertirAString(solicitud.result.paso)
        this.currentStep = paso;
        this.solicitudesSrv.setCurrentStep(this.currentStep);
        this.solicitudesSrv.setStepFinish(paso);
      } else {
        this.snackbarService.open('No se encuentra la solicitus', 'Error', 'error');
      }
    });
   }

  }

  eliminarDecimalesYConvertirAString(numero: number): number {
    return Math.floor(numero);
  }

  changeTab(idTab:number){
    this.currentStep = idTab;
    this.tabs.forEach(tab => {
      tab.disabled = tab.id > this.currentStep + 1 || tab.id <= this.currentStep - 3;
    });
    this.textoBtnAtras =  idTab==1? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente =  idTab==7? 'FINALIZAR' : 'SIGUIENTE';
  }

  atras() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    }
    console.log(this.currentStep);
    this.textoBtnAtras =  this.currentStep==1? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente =  this.currentStep==7? 'FINALIZAR' : 'SIGUIENTE';
  }

  siguiente() {
    if (this.currentStep < 7 && this.isFormValid) {
      this.currentStep++;
      this.solicitudesSrv.setCurrentStep(this.currentStep);
    } else {
      this.snackbarService.open('por favor diligencia el formulario para continuar', 'Error', 'error');
    }
    console.log(this.currentStep);
    this.textoBtnAtras =  this.currentStep==1? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente =  this.currentStep==7? 'FINALIZAR' : 'SIGUIENTE';
  }
}
