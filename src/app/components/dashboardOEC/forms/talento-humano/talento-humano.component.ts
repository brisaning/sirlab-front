import { ChangeDetectorRef, Component, Input, ViewChild } from '@angular/core';
import { showtabletRoles } from 'src/app/core/models/admin.model';
import { actionTable, headerTable } from 'src/app/core/models/general.model';
import { ModulesService } from 'src/app/services/admin/modules/modules.service';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-talento-humano',
  templateUrl: './talento-humano.component.html',
  styleUrls: ['./talento-humano.component.scss']
})
export class TalentoHumanoComponent {

  @Input()
  idSolicitud!: string;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  header: headerTable[] = [
    { name: 'Nombres', descripcion: 'descripcion' },
    { name: 'Cargo autorizado', descripcion: 'cargo' },
    { name: 'Fecha autorización', descripcion: 'fecha' }
  ];

  data: showtabletRoles[] = [];

  actions: actionTable[] = [{ icon: 'visibility', id: 3 }];
  name: string = '';
  descr: string = '';

  constructor(
    private modSvc: ModulesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService
  ) {}

  handleAction(actionElement: any) {
    this.name = actionElement.element.descripcion;
    this.descr = actionElement.element.descripcion;
    this.openDialogCustom(this.name, this.descr);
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
