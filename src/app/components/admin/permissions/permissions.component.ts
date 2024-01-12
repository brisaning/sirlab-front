import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { PermissionsService } from 'src/app/services/admin/permissions/permissions.service';
import {
  responseRoles,
  showtabletRoles,
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';

import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

@Component({
  selector: 'app-permissions',
  templateUrl: './permissions.component.html',
  styleUrls: ['./permissions.component.scss'],
})
export class PermissionsComponent {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  header: headerTable[] = [
    { name: 'Permiso', descripcion: 'descripcion' }
  ];

  data: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 4, msg: 'Ver' }
  ];

  name: string = '';
  descr: string = '';
  textoDialog : string = '';
  descripDialog: string = '';

  permiSelect: showtabletRoles = {
    descripcion: '',
    id: 0,
    detalle: '',
    activate:0
  }

  constructor(
    private router: Router,
    private permSvc: PermissionsService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    this.permSvc.getPermissions().subscribe((data: responseRoles) => {
      if (data.result) {
        this.data = data.result.map((element) => {
          return { descripcion: element.descripcion.trim(), id: element.idRol, detalle: element.detalle, activate: element.activate };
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

    this.name = actionElement.element.descripcion;
    this.descr = actionElement.element.detalle;
    this.permiSelect = actionElement.element;
    if (actionElement.action == 4) {
      this.openDialogCustom(this.name, this.descr);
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
        //console.log(res);
      });
  }

  activarDesactivarPermiso() {
    if (this.permiSelect.activate) {

    } else {

    }
  }
}
