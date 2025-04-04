import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { AuthService } from 'src/app/services/auth/auth.service';
import { NotificationService } from 'src/app/services/notification/notification.service';
import { Notification, NotificationResponse } from 'src/app/core/models/general.model';
import { elementAt } from 'rxjs';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';

@Component({
  selector: 'app-menu-user',
  templateUrl: './menu-user.component.html',
  styleUrls: ['./menu-user.component.scss'],
})
export class MenuUserComponent implements OnInit{

  @ViewChild('edit', { static: true })
  editTemplate!: TemplateRef<any>;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  isAdmin: boolean = false;
  isDasboard: boolean =  false;
  shouldStopPropagation = true;
  nombre: string;
  isOec : boolean = false;
  idOec = 1;
  notificaciones!: Notification[];
  notification: any;
  notifiAlerts!: Notification[];
  notifiSolict!: Notification[];
  notifiSelect!: Notification;

  constructor(
    private store: Store,
    private router: Router,
    private authSvc: AuthService,
    private dialogService: DialogService,
    private notificationService: NotificationService,
    private solicitudService: SolicitudesService,
  ) {
    const isAuthenticated = this.store.selectSnapshot(authsState);

    if (isAuthenticated.result?.oec?.idOrganizacion) {
      this.idOec = isAuthenticated.result.oec?.idOrganizacion;
    }
    

    let rols = isAuthenticated.result.rols;
    const adminObjects = rols.filter(
      (rol: { descripcion: string | string[] }) =>
        rol.descripcion.includes('Administrador')
    );

    const OECObjects = rols.filter(
      (rol: { descripcion: string | string[] }) =>
        rol.descripcion.includes('OEC')
    );

    if (OECObjects.length > 0) {
      this.isOec = true;
    }

    if (adminObjects.length > 0) {
      this.isAdmin = true;
    }

    if (adminObjects.length == 0 && OECObjects.length == 0) {
      this.isDasboard = true;
    }

    this.nombre = isAuthenticated?.result?.nombres.toString() + ' ' + isAuthenticated?.result?.apellidos.toString();

  }

  ngOnInit() {
    this.notificationService.getNotifications(this.idOec).subscribe(
      (data: NotificationResponse) => {
        if (data.isSuccess) {
          // Aquí puedes acceder a las notificaciones a través de data.result.notificaciones
          const notifications = data.result.notificaciones;
          this.notificaciones = notifications;
          this.notifiAlerts = notifications.filter(notification => notification.tipoNotificacion === 'Alerta');
          this.notifiSolict = notifications.filter(notification => notification.tipoNotificacion === 'Solicitud');
        } else {
          //console.error('Error fetching notifications:', data.messages);
        }
      },
      (error) => {
        //console.error('Error fetching notifications:', error);
      }
    );
  }

  viewNotification(info: Notification){
    this.notifiSelect = info;
    this.openDialogWithTemplate(this.editTemplate, '250px', '300px');
  }
  
  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '600px',
    width = '600px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  preventTooltipClose(event: MouseEvent, show: boolean): void {
    if (show) {
      event.stopPropagation();
    }
  }

  RouterAdmin() {
    this.router.navigate(['/admin/']);
  }

  logout() {
    this.authSvc.logout();
    this.router.navigate(['/auth/login']);
  }

  verOrganizacion() {
    sessionStorage.setItem('origen', 'verOrganizacion');
    this.solicitudService.setCurrentStep(1);
    this.router.navigate(['/dashboardOEC/miorganizacion']);
  }
}
