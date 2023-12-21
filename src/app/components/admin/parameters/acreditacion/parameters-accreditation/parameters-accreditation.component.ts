import { Component, OnInit, TemplateRef } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { ParametersService } from '../../../../../services/parameters/parameters.service';
import { Action } from '../../../../../core/const/action';
import { FormControl, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogCustomWithTemplateComponent } from 'src/app/shared/dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';
import { SnackbarService } from 'src/app/shared/snackbar/snackbar.service';

@Component({
  selector: 'app-parameters-accreditation',
  templateUrl: './parameters-accreditation.component.html',
  styleUrls: ['./parameters-accreditation.component.scss'],
})
export class ParametersAccreditationComponent {
  formGroup: FormGroup = new FormGroup({
    name: new FormControl(),
    lastname: new FormControl(),
  });

  yourHeaders: any[] = [{ name: 'ACTIVIDAD', descripcion: 'descripcion' }];
  yourData: any[] = [];
  yourActions: any[] = [
    { icon: 'edit', id: 2 },
    { icon: 'add_circle', id: 1 },
  ];
  isLoading: boolean = false;
  description = '';
  searchTerm = '';
  idParametro = '';
  actividad ='';

  private matDialogRef!: MatDialogRef<DialogCustomWithTemplateComponent>;

  constructor(
    private parametersService: ParametersService,
    private snackbarService: SnackbarService,
    private routeActive: ActivatedRoute,
    private dialogService: DialogService
  ) {}

  ngOnInit() {
    console.log('estoy en paramerCredeyditation');
    this.idParametro = this.routeActive.snapshot.params['idParametro'];

    if (this.idParametro == '1') {
       this.description = 'Acreditación';
    } else if (this.idParametro == '2') {
      this.description = 'Autorización';
    }

    this.getAllActividad();
  }

  getAllActividad() {
    this.parametersService.getAllActividad().subscribe((data) => {
      if (data) {
        this.yourData = data;
        this.isLoading = true;
      } else {
        this.snackbarService.open('Error al realizar la consulta', 'Error', 'error');
      }
    });
  }

  onSearch() {}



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
   /*  if (Action.create === actionElement.action) {
      this.router.navigate([
        `/admin/parametros-componentes/${actionElement.element.idMatriz}`,
      ]);
    } */
  }
}
