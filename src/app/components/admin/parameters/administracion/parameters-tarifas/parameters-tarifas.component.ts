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
  selector: 'app-parameters-tarifas',
  templateUrl: './parameters-tarifas.component.html',
  styleUrls: ['./parameters-tarifas.component.scss']
})
export class ParametersTarifasComponent {
  parametersForm: FormGroup;

  @ViewChild(TabletComponent)
  tableComp!: TabletComponent;

  @ViewChild('template2', { static: true })
  editTemplate!: TemplateRef<any>;

  yourHeaders: any[] = [
    { name: 'Concepto', descripcion: 'concepto' },
    { name: 'Valor día', descripcion: 'valorDiaFormat' }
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
      concepto: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
      idtarifas: ['', [Validators.nullValidator]],
      idConceptostarifas: ['', [Validators.nullValidator]],
      valorDia: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(10)]],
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

  valor='';

  transformAmount(value: any) {
    console.log(value);
    this.valor = value;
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
    this.parametersService.GetAllTarifas().subscribe((data) => {
      if (data) {

        this.yourData = data.map((element:any) => {
          return { 
            idtarifas: element.idtarifas, 
            idConceptostarifas: element.idConceptostarifas ,
            concepto: element.concepto,
            valorDia:element.valorDia,
            valorDiaFormat: '$' + this.formatMoney(element.valorDia) 
          };
        });

        this.dataStatic = this.yourData;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  formatMoney(monto : number){
    const formatoMoneda = new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'COP' 
    });
    
    const montoFormateado = formatoMoneda.format(monto);
    
    return (montoFormateado); 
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
      idtarifas : this.parametersForm.value.idtarifas,
      idConceptostarifas : this.parametersForm.value.idConceptostarifas,
      concepto : this.parametersForm.value.concepto,
      valorDia : this.parametersForm.value.valorDia,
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
        this.parametersService.EditTarifa(data).subscribe(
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
        concepto: actionElement.element.concepto,
        idtarifas:  actionElement.element.idtarifas,
        idConceptostarifas: actionElement.element.idConceptostarifas,
        valorDia:  actionElement.element.valorDia,
      });
      this.openDialogWithTemplate(this.editTemplate, '550px', '600px');
  }
}
}
