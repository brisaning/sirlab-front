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

@Component({
  selector: 'app-consultas',
  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.scss']
})
export class ConsultasComponent {

  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('info', { static: true })
  infoTemplate!: TemplateRef<any>;

  origenSolicitud : OrigenAutorizacionAcreditacion  = {opcn: 'verSolicitud',};;

  header: headerTable[] = [//  idOrganizacion
    { name: ' No.', descripcion: 'index' },
    { name: 'Feha envio', descripcion: 'fechaCreacion' },
    { name: 'Estado', descripcion: 'idEstadoSolicitud' } ,
    { name: 'Organización', descripcion: 'idOrganizacion' }/*,
    { name: 'Tipo tramite', descripcion: 'descripcion' },
    { name: 'Tipo solicitud', descripcion: 'descripcion' },
    { name: 'Estado', descripcion: 'descripcion' },
    { name: 'Fecha límite', descripcion: 'descripcion' } */
  ];

  name: string = '';
  descr: string = '';

  data: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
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
    this.solicitudesSrv.getAllSolicitudesAcreditacion().subscribe((data: any) => {
      console.log(data);
      if (data.result) {
        this.data = data.result.map((element: any, index: number) => {
          return {
            fechaCreacion: element.fechaCreacion,
            idEstadoSolicitud: element.idEstadoSolicitud,
            idOrganizacion: element.idOrganizacion,
            idSolicitudAcreditacion: element.idSolicitudAcreditacion,
            index: index + 1 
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
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    this.cdr.detectChanges();
    this.tableComp.cargeData();
  }
  clearSearch() {
    this.searchTerm = '';
    this.data = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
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
    this.route.navigate(['/dashboardOEC/acreditacion/'+ this.origenSolicitud.opcn + '/'+id]);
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
