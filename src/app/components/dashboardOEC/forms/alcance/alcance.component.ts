import { Component, Input, ViewChild } from '@angular/core';
import { SolicitudesService } from 'src/app/services/oec/solicitudes/solicitudes.service';
import { ParametersService } from 'src/app/services/parameters/parameters.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-alcance',
  templateUrl: './alcance.component.html',
  styleUrls: ['./alcance.component.scss']
})
export class AlcanceComponent {

  @Input()
  idSolicitud!: string;


  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  yourHeaders: any[] = [{ name: 'MATRIZ', descripcion: 'descripcion' }];
  yourData: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [];

  searchTerm = '';


  constructor(
    private parametersService: ParametersService,
    private solicitudesSrv: SolicitudesService,
  ) {
    this.getAllMatriz();
    this.idSolicitud = this.solicitudesSrv.getIdSolicitud().toString();
  }

  getAllMatriz() {
    let idSol = parseInt(this.idSolicitud );
    idSol = 1;
    this.parametersService.getAllArrays(idSol).subscribe((data: any[]) => {
      if (data) {
        this.yourData = data;
        this.dataStatic = data;
      } else {
        alert('Error al realizar la consulta');
      }
    });
  }

  handleAction(actionElement: any) {

  }

  onSearch() {
    //console.log( this.dataStatic);
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  clearSearch() {
    this.searchTerm = '';
    this.yourData = this.dataStatic.filter((item) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

}
