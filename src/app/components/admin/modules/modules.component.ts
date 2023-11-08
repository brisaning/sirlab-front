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
import { headetTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

/**
 * @title Basic use of `<table mat-table>`
 */

@Component({
  selector: 'app-modules',
  templateUrl: './modules.component.html',
  styleUrls: ['./modules.component.scss'],
})
export class ModulesComponent implements OnInit {

  formGroup: FormGroup = new FormGroup({
    name: new FormControl(),
    lastname: new FormControl(),
  });

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('info', { static: true })
  infoTemplate!: TemplateRef<any>;

  header: headetTable[] = [
    { name: 'Módulo', descripcion: 'descripcion' },
    { name: 'id', descripcion: 'id' },
  ];

  name: string = '';
  descr: string = '';

  data: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
  actions: actionTable[] = [{ icon: 'visibility', id: 3 }];

  constructor(
    private router: Router,
    private modSvc: ModulesService,
    private cdr: ChangeDetectorRef,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    this.modSvc.GetAllModulos().subscribe((data: responseRoles) => {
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

  openDialogWithTemplate() {
    this.matDialogRef = this.dialogService
      .openDialogTemplate({  template: this.infoTemplate })

      this.matDialogRef.afterClosed()
      .subscribe((res) => {
      //  console.log(res);
      });
  }

  onSave() {
    console.log(this.formGroup.value);
    this.formGroup.reset();
    this.matDialogRef.close();
  }
}
