import { ChangeDetectorRef, Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { PermissionsService } from 'src/app/services/admin/permissions/permissions.service';
import {
  responseRoles,
  showtabletRoles,
} from 'src/app/core/models/admin.model';
import { headetTable, actionTable } from 'src/app/core/models/general.model';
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

  @ViewChild('info', { static: true })
  infoTemplate!: TemplateRef<any>;

  header: headetTable[] = [
    { name: 'Permiso', descripcion: 'descripcion' },
    { name: 'id', descripcion: 'id' },
  ];

  data: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 4 },
    { icon: 'block', id: 2 },
  ];

  name: string = '';
  descr: string = '';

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
          return { descripcion: element.descripcion.trim(), id: element.idRol };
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

  handleAction(actionElement: any) {

    this.name = actionElement.element.descripcion;
    this.descr = actionElement.element.descripcion;
    if (actionElement.action == 4) {
      this.openDialogCustom(this.name, this.descr);
    } else {
      this.openDialogWithTemplate();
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

  openDialogWithTemplate() {
    this.matDialogRef = this.dialogService
      .openDialogTemplate({  template: this.infoTemplate }, '500px', '400px')

      this.matDialogRef.afterClosed()
      .subscribe((res) => {
      //  console.log(res);
      });
  }

  activarDesactivarPermiso() {
    console.log('lo que sea');
  }
}
