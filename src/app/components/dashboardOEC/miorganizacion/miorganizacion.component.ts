import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthService } from 'src/app/services/auth/auth.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';

@Component({
  selector: 'app-miorganizacion',
  templateUrl: './miorganizacion.component.html',
  styleUrls: ['./miorganizacion.component.scss']
})
export class MiorganizacionComponent implements OnInit {
  idSolicitud:string = '';
  currentStep =1;
  isFormValid = false;
  btnFInalPaso1Valid = false;
  textoBtnAtras = 'ATRÁS';
  textBtnSiguiente = 'SIGUIENTE';
  tipoSolicitud = 3;
  stepFinish = 4;
  idOec = 0;
  paginaSelect='Intro';

  dataOrg:any;

  //pasos:  identificacionOrgnismo - representanteLegal -PrevencioConflicto - seleccionMatrice - alcance - TalentoHumano - firmayEnvio

  tabs: { id: number, label: string, disabled: boolean }[] = [
    { id: 1, label: 'Identificación organismo de evaluación de la conformidad', disabled: false },
    { id: 2, label: 'Represente legal/ suplente o apoderado', disabled: true }
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private snackbarService: SnackbarService,
    private store: Store,
    private authSvc: AuthService,) {
     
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
    this.solicitudesSrv.getCurrentStep().subscribe(step => {
      this.currentStep = step;
    });
    this.getDataOrganizacion();
  }

  getDataOrganizacion() {
    
    const isAuthenticated = this.store.selectSnapshot(authsState);
    if (isAuthenticated.result?.oec?.idOrganizacion) {
      this.idOec = isAuthenticated.result.oec?.idOrganizacion;
    }
    
    this.paso1_1();
    
  }

  paso1_1(){
    this.solicitudesSrv
      .ObtenerOrganizacionPaso1(this.idOec)
      .subscribe(async (data: any) => {
        if (data !== undefined) {
          if (data.isSuccess) {
            
            this.dataOrg = data.result;
          }
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });
  }

  paso1_2(){
    this.solicitudesSrv
      .ObtenerOrganizacionPaso2(this.idOec)
      .subscribe(async (data: any) => {
        if (data !== undefined) {
          if (data.isSuccess) {
            

          }
        } else {
          this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
        }
      });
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
