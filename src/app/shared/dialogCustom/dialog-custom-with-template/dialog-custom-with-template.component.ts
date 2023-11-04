import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DialogModel, DialogTemplateData } from '../dialog-model';

@Component({
  selector: 'app-dialog-custom-with-template',
  templateUrl: './dialog-custom-with-template.component.html',
  styleUrls: ['./dialog-custom-with-template.component.scss']
})
export class DialogCustomWithTemplateComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data:DialogTemplateData){

  }
}
