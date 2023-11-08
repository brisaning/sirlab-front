import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { RolesService } from 'src/app/services/admin/roles/roles.service';
import {
  responseRoles,
  showtabletRoles,
} from 'src/app/core/models/admin.model';
import { headetTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-roles',
  templateUrl: './roles.component.html',
  styleUrls: ['./roles.component.scss'],
})
export class RolesComponent implements OnInit {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  header: headetTable[] = [
    { name: 'Módulo', descripcion: 'descripcion' },
    { name: 'id', descripcion: 'id' },
  ];

  data: showtabletRoles[] = [];
  dataStatic: showtabletRoles[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 3 },
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
  ];

  constructor(
    private router: Router,
    private rolesSvc: RolesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.rolesSvc.getRoles().subscribe((data: responseRoles) => {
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
    if (Action.create === actionElement.id) {
      this.router.navigate(['/dashboard/parametros-matrices']);
    }
  }
}
