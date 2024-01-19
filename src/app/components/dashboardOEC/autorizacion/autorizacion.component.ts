import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { DataService } from 'src/app/services/common/data.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';


@Component({
  selector: 'app-autorizacion',
  templateUrl: './autorizacion.component.html',
  styleUrls: ['./autorizacion.component.scss']
})
export class AutorizacionComponent {

  idSolicitud:string = '';
  currentStep =1;
  isFormValid = false;
  btnFInalPaso1Valid = false;
  textoBtnAtras = 'Cancelar';
  textBtnSiguiente = 'SIGUIENTE';
  tipoSolicitud = 2;
  stepFinish = 1;
  //pasos:  identificacionOrgnismo - representanteLegal -PrevencioConflicto - seleccionMatrice - alcance - TalentoHumano - firmayEnvio

  tabs: { id: number, label: string, disabled: boolean }[] = [
    { id: 1, label: 'Identificación organización solicitante de autorización', disabled: false },
    { id: 2, label: 'Represente legal/ suplente o apoderado', disabled: true },
    { id: 3, label: 'Variables asociadas al alcance en la autorización', disabled: true },
    { id: 4, label: 'Información general de actividades a autorizar', disabled: true },
    { id: 5, label: 'Alcance', disabled: true },
    { id: 6, label: 'Firma y envio de la solicitud', disabled: true }
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute,) {
         this.routeActive.paramMap.subscribe((params) => {
            const idsol= params.get('idSolicitud')
            this.idSolicitud = idsol?idsol:'0';
            if (this.idSolicitud !== '0') {
              this.solicitudesSrv.setIdSolicitud(parseInt(this.idSolicitud));
              this.getSolicitudById();
            } else {
              this.solicitudesSrv.setCurrentStep(1);
              this.solicitudesSrv.setStepFinish(1);
            }
          });

          this.solicitudesSrv.setTipoSolicitud(this.tipoSolicitud);
          //this.mostrarSnackbar();
  }

  mostrarSnackbar() {
    this.snackbarService.open('En este espacio puedes crear nuevas solicitudes de Autorización, para consultar o retomar una solicitud ve a la opción consultas', 'Info', 'info');
  }
  private currentStepSubscription: Subscription | undefined;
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

    this.currentStepSubscription = this.solicitudesSrv.getCurrentStep().subscribe(step => {
      this.currentStep = step;
      // Puedes realizar acciones adicionales aquí cuando el valor cambie, si es necesario
    });
  }

  getSolicitudById(){
   if (this.idSolicitud && this.idSolicitud!== '0' ) {
    let idSol = parseInt(this.idSolicitud);
    this.solicitudesSrv.getSolicitudById_Auto(idSol).subscribe((solicitud : any)=> {
      console.log('entro', solicitud);
      if (solicitud.result.existe){
        this.solicitudesSrv.setIdSolicitud(parseInt(this.idSolicitud));
        let paso = this.eliminarDecimalesYConvertirAString(solicitud.result.paso)
        this.currentStep = paso;
        this.solicitudesSrv.setCurrentStep(this.currentStep);
      } else {
        this.snackbarService.open('Ha ocurrido un error la solcitud no existe', 'Error', 'error');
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
      this.snackbarService.open('Por favor diligencia todos los campos del formulario y guarda para poder continuar', 'Advertencia', 'warning');
    }
    console.log(this.currentStep);
    this.textoBtnAtras =  this.currentStep==1? 'CANCELAR' : 'ATRÁS';
    this.textBtnSiguiente =  this.currentStep==7? 'FINALIZAR' : 'SIGUIENTE';
  }
}
