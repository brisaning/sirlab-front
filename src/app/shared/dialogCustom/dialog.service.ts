import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef  } from '@angular/material/dialog';
import { DialogCustomComponent } from './dialog-custom/dialog-custom.component';
import { DialogModel, DialogTemplateData } from './dialog-model';
import { DialogCustomWithTemplateComponent } from './dialog-custom-with-template/dialog-custom-with-template.component';

@Injectable({
  providedIn: 'root'
})
export class DialogService {

  constructor(
    private matDialog: MatDialog
  ) { }

  openDialog(data: DialogModel){
    return this.matDialog.open(DialogCustomComponent, {data});
  }

  openDialogTemplate(data: DialogTemplateData, height='540px', width= '400px', disableClose = false ){
    return this.matDialog.open(DialogCustomWithTemplateComponent, {data,  height: height,
    width: width, disableClose: disableClose})
  }

  closeDialog(dialogRef: MatDialogRef<any>) {
    dialogRef.close();
  }
}
