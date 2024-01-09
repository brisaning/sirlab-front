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

@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.scss']
})
export class ConsultasComponent {

  searchTerm = '';

  tipeSolicitudList = ['Acreditación', 'Autorización']

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('info', { static: true })
  infoTemplate!: TemplateRef<any>;

  origenSolicitud : OrigenAutorizacionAcreditacion  = {opcn: 'verSolicitud',};;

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

  data: Solicitud[] = [];
  dataStatic: Solicitud[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Ver'},
    { icon: 'edit', id: 2, msg: 'Editar' }
  ];

  constructor(
    private solicitudesSrv: SolicitudesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService,
    private route: Router,
  ) {}

  ngOnInit() {
    this.solicitudesSrv.getAllSolicitudes().subscribe((data: any) => {
      console.log(data);
      if (data.result) {
        this.data = data.result.solicitud.map((element: any, index: number) => {
          return {
            index: index + 1,
            fechaCreacion: element.fechaCreacion,
            idSolicitudAcreditacion: element.idSolicitud,
            estado: element.estado,
            nameOrganizacion: element.nombreOrganizacion,
            nit: element.nit,
            tipoSolicitud: element.tipoSolicitud
           };
        });
        console.log(this.data);
        this.dataStatic = this.data;
        this.cdr.detectChanges();
        this.tableComp.cargeData();
      }
    });
  }

  onSearch() {
    this.data = this.dataStatic.filter((item) =>
      item.nameOrganizacion.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.estado.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      item.tipoSolicitud.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }

  filterTipeSolicitud(tipo:any) {
    console.log(tipo);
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

    if (Action.read === actionElement.action) {
      this.origenSolicitud = {
        opcn:'verSolicitud',
      };
    } else if (Action.update === actionElement.action) {
      this.origenSolicitud = {
        opcn:'editarSolicitud',
      };
    }
    let id = actionElement.element.idSolicitudAcreditacion;
    let tipo = actionElement.element.tipoSolicitud;
    tipo =  tipo=='Acreditación' ? 'acreditacion' : 'autorizacion';
    this.route.navigate(['/dashboardOEC/'+tipo+'/'+ this.origenSolicitud.opcn + '/'+id]);
  }

  openDialogCustom(name: string, descr: string) {
    this.dialogService
      .openDialog({
        title: name,
        content: descr,
      })
      .afterClosed()
      .subscribe((res) => {
        //console.log(res);
      });
  }


}
