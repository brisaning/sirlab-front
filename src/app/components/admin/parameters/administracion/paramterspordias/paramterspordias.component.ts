import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../../../services/parameters/parameters.service';
import { Action } from '../../../../../core/const/action';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-paramterspordias',
  templateUrl: './paramterspordias.component.html',
  styleUrls: ['./paramterspordias.component.scss']
})
export class ParamterspordiasComponent {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;
  yourHeaders: any[] = [
    { name: 'ID', descripcion: 'idParametrosDias' },
    { name: 'Desde', descripcion: 'desde' },
    { name: 'Hasta', descripcion: 'hasta' },
    { name: 'Dias Visita', descripcion: 'diasVisita' },
    { name: 'Dias Evaluacion', descripcion: 'diasEvaluacion' },
    { name: 'Factor', descripcion: 'factor' },
  ];
  yourData: any[] = [];

  dataStatic: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2, msg: 'Editar'}
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  idParametro=';'
  isAuthenticated = this.store.selectSnapshot(authsState);
  rolUser= '';
  nameUser = '';
  action = '';
  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private parametersService: ParametersService,
    private router: Router,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService,
    private fb: FormBuilder,
    private store: Store,
    private snackbarService: SnackbarService,
  ) {
    this.parametersForm = this.fb.group({
      idParametrosDias: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
      desde: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
      hasta: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
      diasVisita: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
      diasEvaluacion: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
      factor: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]]
    });
    this.getUserData();
  }

  noSpecialCharsValidator() {
    return (control: { value: string; }) => {
      const regex = /^[a-zA-Z\s]+$/;
      const isValid = regex.test(control.value);

      return isValid ? null : { invalidChars: true };
    };
  }

  ngOnInit() {
    this.idParametro = this.routeActive.snapshot.params['idParametro'];

    if (this.idParametro == '1') {
       this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }
    this.getAllMatriz();
  }

  getUserData(){

    let rols = this.isAuthenticated.result?.rols;
    if (rols) {
      const adminObjects = rols.filter(
        (rol: { descripcion: string | string[] }) =>
          rol.descripcion.includes('Administrador')
      );

      if (adminObjects.length > 0) {
        this.rolUser = 'Administrador';
      }
    }
    this.nameUser = this.isAuthenticated?.result?.nombres + ' ' + this.isAuthenticated?.result?.apellidos;
  }

  getAllMatriz() {
    this.parametersService.GeAllparametrosDias().subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.dataStatic = data;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  onSearch() {
    this.yourData = this.dataStatic.filter((item: any) =>
      item.concepto.toLowerCase().includes(this.searchTerm.toLowerCase())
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

  onSave() {
    const data={
      idParametrosDias : this.parametersForm.value.idParametrosDias,
      desde : this.parametersForm.value.desde,
      hasta : this.parametersForm.value.hasta,
      diasVisita : this.parametersForm.value.diasVisita,
      diasEvaluacion : this.parametersForm.value.diasEvaluacion,
      factor : this.parametersForm.value.factor,
      fechaCreacion: new Date(),
      usuarioCreacion: this.rolUser + '-' + this.nameUser,
      usuarioModificacion: this.rolUser,
      fechaModificacion: new Date(),
      message: "string",
      issucess: true
    }

    if (this.parametersForm.valid) {

      if (this.action == "Crear") {
        this.parametersService.insertMatriz(data).subscribe(
            data=>{
              if (data) {
                this.snackbarService.open('Registro creado correctamente', 'Correcto', 'success');
                this.getAllMatriz();
              } else {
                this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
              }
            }
          );
      } else if (this.action == "Editar") {
        this.parametersService.EditParametrosDias(data).subscribe(
          data=>{
            if (data) {
              this.snackbarService.open('Registro actualizado correctamente', 'Correcto', 'success');
              this.getAllMatriz();
            } else {
              this.snackbarService.open('Ha ocurrido un error por favor intenta más tarde', 'Error', 'error');
            }
          }
        );
      }
      this.parametersForm.reset();
      this.matDialogRef.close();
    }


  }

  createTarifa(){
    this.parametersForm.reset();
    this.parametersForm.patchValue({
      id:  0
    });
    this.action = 'Crear';

    this.openDialogWithTemplate(this.editTemplate, '250px', '400px');
  }

  openDialogWithTemplate(
    templateSelect: TemplateRef<any>,
    height = '600px',
    width = '600px'
  ) {
    this.matDialogRef = this.dialogService.openDialogTemplate(
      { template: templateSelect },
      height,
      width
    );

    this.matDialogRef.afterClosed().subscribe((res) => {
    });
  }

  handleAction(actionElement: any) {
    console.log(actionElement);
    if (Action.create === actionElement.action) {
      this.router.navigate([
        `/admin/parametros-componentes/${this.idParametro}/${actionElement.element.idMatriz}`,
      ]);
    } else if (Action.update === actionElement.action) {
      this.action = 'Editar';
      this.parametersForm.patchValue({
        idParametrosDias: actionElement.element.idParametrosDias,
        desde:  actionElement.element.desde,
        hasta: actionElement.element.hasta,
        diasVisita:  actionElement.element.diasVisita,
        diasEvaluacion: actionElement.element.diasEvaluacion,
        factor:  actionElement.element.factor
      });
      this.openDialogWithTemplate(this.editTemplate, '550px', '600px');
  }
}
}
