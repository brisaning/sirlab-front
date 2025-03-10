import {
  ChangeDetectorRef,
  Component,
  OnInit,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { ModulesService } from 'src/app/services/admin/modules/modules.service';
import {
  responseRoles,
  showtabletRoles,
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable, OrigenAutorizacionAcreditacion } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { Solicitud } from 'src/app/models/solicitud';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.scss']
})
export class ConsultasComponent {

  @ViewChild('delete', { static: true })
  deleteTemplate!: TemplateRef<any>;

  searchTerm = '';

  tipeSolicitudList = ['Acreditación', 'Autorización'];
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('info', { static: true })
  infoTemplate!: TemplateRef<any>;

  origenSolicitud : OrigenAutorizacionAcreditacion  = {opcn: 'verSolicitud',};;
  isAuthenticated = this.store.selectSnapshot(authsState);

  IdUsuario= '';

  //Estados de la solicitud: 

  header: headerTable[] = [//  idOrganizacion
    { name: 'No.', descripcion: 'index' },
    { name: 'Feha envio', descripcion: 'fechaCreacion' },
    { name: 'id solicitud', descripcion: 'idSolicitudAcreditacion' } ,
    { name: 'Estado', descripcion: 'estado' },
    { name: 'Organización', descripcion: 'nameOrganizacion' },
    { name: 'Nit', descripcion: 'nit' },
    { name: 'Tipo solicitud', descripcion: 'tipoSolicitud' }
  ];

  name: string = '';
  descr: string = '';
  isLoading: boolean = false;

  data: Solicitud[] = [];
  dataStatic: Solicitud[] = [];
  SolicitudSelect : Solicitud | undefined;
  actions: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Consultar'},
    { icon: 'edit', id: 2, msg: 'Retomar solicitud' },
    { icon: 'delete', id: 3, msg: 'Eliminar' },
    { icon: 'sms_failed', id: 5, msg: 'Resolver reclamaciones'}
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private route: Router,
    private snackbarService: SnackbarService,
    private store: Store
  ) {}

  ngOnInit() {
    this.cargardata();
  }

  cargardata(){
    this.isLoading = false;
    
    this.IdUsuario = this.isAuthenticated.result.idUser;
    this.solicitudesSrv.getAllSolicitudes(this.IdUsuario).subscribe((data: any) => {
      if (data.result?.solicitud?.length>0) {
        this.data = data.result.solicitud.map((element: any, index: number) => {
          return {
            index: index + 1,
            fechaCreacion: this.formatFecha(element.fechaCreacion),
            idSolicitudAcreditacion: element.idSolicitud,
            estado: element.estado,
            nameOrganizacion: element.nombreOrganizacion,
            nit: element.nit,
            tipoSolicitud: element.tipoSolicitud,
            permiteCambios: element.permiteCambios
           };
        });
        this.isLoading = true;
        this.dataStatic = this.data;
        this.cdr.detectChanges();
        this.tableComp.cargeData();
      } else {
        
        this.isLoading = true;
      }
    });
  }

  formatFecha(fechaSeleccionada: string){
    const fechaObjeto = new Date(fechaSeleccionada);
    const year = fechaObjeto.getFullYear();
    const month = fechaObjeto.getMonth() + 1;
    const day = fechaObjeto.getDate();
    const formattedMonth = month < 10 ? `0${month}` : month;
    const formattedDay = day < 10 ? `0${day}` : day;
    const fechaFormateada = `${year}-${formattedMonth}-${formattedDay}`;

   return (fechaFormateada);

  }

  onSearch() {
    this.data = this.dataStatic.filter((item) =>
      item.nameOrganizacion.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.estado.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.nit.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.idSolicitudAcreditacion.toString().includes(this.searchTerm.toLowerCase()) ||
      item.tipoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  filterTipeSolicitud(tipo:any) {
    this.data = this.dataStatic.filter((item) =>
      item.tipoSolicitud.toLowerCase().includes(tipo.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.data = this.dataStatic.filter((item) =>
      item.nameOrganizacion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  handleAction(actionElement: any) {
    this.SolicitudSelect = actionElement.element;
    let id = actionElement.element.idSolicitudAcreditacion;
    let tipo = actionElement.element.tipoSolicitud;
    tipo =  tipo=='Acreditación' ? 'acreditacion' : 'autorizacion';

    if (Action.read === actionElement.action) {
      this.origenSolicitud = {
        opcn:'verSolicitud',
      };
      this.route.navigate(['/dashboardOEC/'+tipo+'/'+ this.origenSolicitud.opcn + '/'+id]);
    } else if (Action.update === actionElement.action) {
      this.origenSolicitud = {
        opcn:'editarSolicitud',
      };
      if (actionElement.element.permiteCambios) {
        this.route.navigate(['/dashboardOEC/'+tipo+'/'+ this.origenSolicitud.opcn + '/'+id]);
      } else  {
        this.snackbarService.open('La solicitud ha sido enviada y no puede ser editada.', 'Error', 'error');
      }
    } else if (actionElement.action === 5) {
      this.route.navigate(['/dashboardOEC/resolver-reclamaciones/' + id]);
    } else if (Action.delete === actionElement.action) {
      this.openDialogWithTemplate(this.deleteTemplate, '250px', '400px');
    }
  }

  openDialogCustom(name: string, descr: string) {
    this.dialogService
      .openDialog({
        title: name,
        content: descr,
      })
      .afterClosed()
      .subscribe((res) => {
      });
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

  closeDialog() {
    this.dialogService.closeDialog(this.matDialogRef);
  }

  deleteSolicitud(){
    let dataSol = {
      "idSolicitud": this.SolicitudSelect?.idSolicitudAcreditacion,
      "tipoSolicitud": this.SolicitudSelect?.tipoSolicitud == 'Acreditación' ? 1: 2
    }
    this.solicitudesSrv.DeleteSolicitud(dataSol).subscribe(data =>{
      if (data) {
        this.snackbarService.open('La solicitud ha sido eliminada correctamente.', 'Correcto', 'success');
        this.cargardata();
      } else {
        this.snackbarService.open('Ha ocurrido un error por favor intenta mas tarde', 'Error', 'error');
      }
      this.closeDialog();
    })
  }
}
