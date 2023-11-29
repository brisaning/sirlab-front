import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../../../services/parameters/parameters.service';
import { Action } from '../../../../../core/const/action';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';

@Component({
  selector: 'app-parameters-technical',
  templateUrl: './parameters-technical.component.html',
  styleUrls: ['./parameters-technical.component.scss'],
})
export class ParametersTechnicalComponent {

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  formGroup: FormGroup = new FormGroup({
    name: new FormControl(),
    lastname: new FormControl(),
  });

  yourHeaders: any[] = [{ name: 'Metodo', descripcion: 'descripcion' }];
  yourData: any[] = [];
  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2 },
    { icon: 'add_circle', id: 1 },
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  idParametroMatriz = '';
  idComponente = '';
  idActividad = '';
  idParametroGrupo = '';
  idParametroVariable = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    this.description = this.routeActive.snapshot.params['nameParametro'];
    this.routeActive.paramMap.subscribe((params) => {
      const idParametroMatriz = params.get('idParametroMatriz');
      this.idParametroMatriz = idParametroMatriz ? idParametroMatriz : '';
      const idComponente = params.get('idParametroComponente');
      this.idComponente = idComponente ? idComponente : '';
      const idActividad = params.get('idParametroActividad');
      this.idActividad = idActividad ? idActividad : '';
      const idParametroGrupo = params.get('idParametroActividad');
      this.idParametroGrupo = idParametroGrupo ? idParametroGrupo : '';
      const idParametroVariable = params.get('idParametroVariable');
      this.idParametroVariable = idParametroVariable ? idParametroVariable : '';
    });
    this.getAllMatriz();
  }

  getAllMatriz() {
    this.parametersService.getTecnicaPorVariable(
      this.idParametroMatriz,
      this.idComponente,
      this.idActividad,
      this.idParametroGrupo,
      this.idParametroVariable
    ).subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.dataStatic = data;
        this.isLoading = true;
      } else {
        alert('Error al realizar la consulta');
      }
    });
  }

  onSearch() {
    //console.log( this.dataStatic);
    this.yourData = this.dataStatic.filter((item: any) =>
      item.descripcion.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
    console.log(this.yourData);
    this.tableComp.cargeData();
  }

  onSave() {
    console.log(this.formGroup.value);
    this.formGroup.reset();
    this.matDialogRef.close();
  }

  openDialogWithTemplate(template: TemplateRef<any>) {
    this.matDialogRef = this.dialogService.openDialogTemplate({ template });

    this.matDialogRef.afterClosed().subscribe((res) => {
      console.log(res);
    });
  }

  handleAction(actionElement: any) {
    console.log(actionElement);
    if (Action.create === actionElement.action) {
      this.router.navigate([
        `/admin/parametros-metodo/${this.idParametroMatriz}/${this.idComponente}/${this.idActividad}/${this.idParametroGrupo}/${this.idParametroVariable}/${actionElement.element.idTecnica}`,
      ]);
    }
  }
}
