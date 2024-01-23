import { Component, Input, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { environment } from 'src/app/environment/environment';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { authsState } from 'src/app/state/auth/auth.state';

@Component({
  selector: 'app-firmay-envio',
  templateUrl: './firmay-envio.component.html',
  styleUrls: ['./firmay-envio.component.scss']
})
export class FirmayEnvioComponent implements OnInit {

  @Input()
  idSolicitud!: string;

  @Input()
  tipoSolicitud!: number;

  @ViewChild('delete', { static: true })
  deleteTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  responsableForm: FormGroup;
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser = '';
  nameUser = '';
  documentoSolicituAcreditacion = '';
  private apiUrl = environment.urlBaseSolicitud;
  contador = 0;
  generoPdf = false;
  textoBtnRetroceder = 'ATRÁS';
  idUsuario=0;

  constructor(
    private snackbarService: SnackbarService,
    private solicitudesSrv: SolicitudesService,
    private store: Store,
    private fb: FormBuilder,
    private dialogService: DialogService, 
    private route: Router,
    private routeActive: ActivatedRoute
  ) {
    this.responsableForm = this.fb.group({
      responsable: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(30), this.noSpecialCharsValidator() ]],
      cargo: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(30), this.noSpecialCharsValidator() ]],
    });
    this.getUserData();
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  origen: any;
  ngOnInit(): void {
    this.solicitudesSrv.setbtnFInalPaso1(false);
    this.solicitudesSrv.setFormValidity(false);
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
    this.routeActive.paramMap.subscribe((params) => {
      this.origen= params.get('origen');
      if (this.origen == 'verSolicitud') {
        this.responsableForm.disable();
        this.solicitudesSrv.setbtnFInalPaso1(true);
        this.solicitudesSrv.setFormValidity(true);
      }
    });
    this.getDataSolicitud();
    this.solicitudesSrv.getStepFinish().subscribe(step => {
      if (step < 7) {
        this.solicitudesSrv.setStepFinish(7);
      }
    });
  }

  getUserData() {
    this.nameUser = this.isAuthenticated?.result?.idUser;
  }

  getDataSolicitud() {
    let isSol = parseInt(this.idSolicitud);
    console.log(isSol);
    this.solicitudesSrv
      .getEnvioSolicitud(isSol, this.tipoSolicitud)
      .subscribe((data: any) => {
        if (data !== undefined) {
          console.log(data);
          this.responsableForm.patchValue({
            responsable: data.result.responsable,
            cargo: data.result.cargo
          });
          this.documentoSolicituAcreditacion = data.result.documento
        } else {

        }
      });
  }

  descargarPDF() {
    let id = parseInt(this.idSolicitud);
    this.solicitudesSrv.getDescargaArchivo(15).subscribe((data: any) => {
      console.log(this.apiUrl, data);
      let base64String = data.result.base64;
      const byteCharacters = atob(base64String);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);


      const blob = new Blob([byteArray], { type: 'application/pdf' });


      const blobUrl = URL.createObjectURL(blob);

      window.open(blobUrl, '_blank');

      this.generoPdf = true;
    });

  }

  handleFileChange(base64File: string, namefile = '') {
    if (base64File =='archivonovalido') {
      this.snackbarService.open('Selecciona un archivo de formato .pdf', 'Error', 'error');
      base64File ='';
    } else {
      if (namefile == 'documentoSolicituAcreditacion') {
        this.documentoSolicituAcreditacion = base64File;
      }
    }
    
  }

  enviar(confirmado: string = "No") {

    if (confirmado == "No") {
      this.openDialogWithTemplate(this.deleteTemplate);
    }

    else {
      if (this.responsableForm.valid && this.generoPdf == true) {
        let data = {
          IdSolicitud: this.idSolicitud,
          responsable: this.responsableForm.value.responsable,
          cargo: this.responsableForm.value.cargo,
          base64: this.documentoSolicituAcreditacion,
          idUsuario: this.nameUser
        }

        this.solicitudesSrv
          .InsertFirmaYenvioSolicitud(data)
          .subscribe((data: any) => {
            console.log(data);
            if (data.isSuccess) {
              this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
              this.contador++;
              this.textoBtnRetroceder = 'Volver a principal';
              this.solicitudesSrv.setbtnFInalPaso1(true);
              this.solicitudesSrv.setFormValidity(true);
              this.solicitudesSrv.setCurrentStep(8);
              this.closeDialog();
            } else {
              this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
            }
          });
      } else {
        this.snackbarService.open('Por favor llena los campos del formulario y descarga el formato con su firma correspondiente', 'Error', 'error');
      }
    }


  }

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '540px',
    width = '400px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
      //  console.log(res);
    });
  }

  finalizar(){
    this.solicitudesSrv.setStepFinish(1);
    this.route.navigate(['/dashboardOEC']);
  }

  atras(){
    if (this.tipoSolicitud==1) {
      this.solicitudesSrv.setCurrentStep(6);
    } else if (this.tipoSolicitud==2)  {
      this.solicitudesSrv.setCurrentStep(5);
    }
    
  }

  base64File=''
}
