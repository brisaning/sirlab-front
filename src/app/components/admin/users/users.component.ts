import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { Action } from '../../../core/const/action';
import { Router } from '@angular/router';
import { UsersService } from 'src/app/services/admin/users/users.service';
import {
  responsegetAllUser,
  showTableUsers,
} from 'src/app/core/models/admin.model';
import { headerTable, actionTable } from 'src/app/core/models/general.model';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.scss'],
})
export class UsersComponent {
  searchTerm = '';

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  header: headerTable[] = [
    { name: 'Nombres', descripcion: 'nombres' },
    { name: 'apellidos', descripcion: 'apellidos' },
    { name: 'correoElectronico', descripcion: 'correoElectronico' },
    { name: 'fechaRegistro', descripcion: 'fechaRegistro' },
    { name: 'idCiudad', descripcion: 'idCiudad' },
    { name: 'idOrganizacion', descripcion: 'idOrganizacion' },
    { name: 'numeroDocumento', descripcion: 'numeroDocumento' },
    { name: 'phoneNumber', descripcion: 'phoneNumber' },
    { name: 'userName', descripcion: 'userName' },
  ];

  data: showTableUsers[] = [];
  dataStatic: showTableUsers[] = [];
  actions: actionTable[] = [
    { icon: 'visibility', id: 3 },
    { icon: 'edit', id: 2 },
    { icon: 'delete', id: 3 },
  ];

  constructor(
    private router: Router,
    private usrSvc: UsersService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.usrSvc.GetAllUser().subscribe((data: responsegetAllUser) => {
      if (data.result) {
        console.log(data.result);
        this.data = data.result.map((element) => {
          return {
            nombres: element.nombres.trim(),
            apellidos: element.apellidos.trim(),
            correoElectronico: element.correoElectronico.trim(),
            fechaRegistro: element.fechaRegistro,
            idCiudad: element.idCiudad,
            idOrganizacion: element.idOrganizacion,
            numeroDocumento: element.numeroDocumento,
            phoneNumber: element.phoneNumber,
            userName: element.userName,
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
    this.data = this.dataStatic.filter(
      (item) =>
        item.apellidos.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        item.nombres.toLowerCase().includes(this.searchTerm.toLowerCase())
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
