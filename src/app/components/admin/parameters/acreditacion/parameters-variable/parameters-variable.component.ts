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
  selector: 'app-parameters-variable',
  templateUrl: './parameters-variable.component.html',
  styleUrls: ['./parameters-variable.component.scss'],
})
export class ParametersVariableComponent {
  formGroup: FormGroup = new FormGroup({
    name: new FormControl(),
    lastname: new FormControl(),
  });

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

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
      const idParametroGrupo = params.get('idParametroGrupo');
      this.idParametroGrupo = idParametroGrupo ? idParametroGrupo : '';
      // this.getAllActividad(idParametroMatriz, idComponente);
    });
    this.getAllVariable();
  }

  getAllVariable() {
    this.parametersService
      .getVariablePorGrupo(
        this.idParametroMatriz,
        this.idComponente,
        this.idActividad,
        this.idParametroGrupo
      )
      .subscribe((data) => {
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
        `/admin/parametros-tecnica/${this.idParametroMatriz}/${this.idComponente}/${this.idActividad}/${this.idParametroGrupo}/${actionElement.element.idVariable}`,
      ]);
    }
  }
}
