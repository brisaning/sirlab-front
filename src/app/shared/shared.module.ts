import { NgModule } from '@angular/core';
import { TabletComponent } from './tablet/tablet.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { SnackbarComponent } from './snackbar/snackbar.component';
import { LoadingComponent } from './loading/loading.component';
import { DialogCustomComponent } from './dialogCustom/dialog-custom/dialog-custom.component';
import { DialogCustomWithTemplateComponent } from './dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';
import { FiltersComponent } from './filters/filters.component';
import { FormsModule } from '@angular/forms';
import { FileInputComponent } from './file-input/file-input.component';

@NgModule({
  declarations: [
    TabletComponent,
    SnackbarComponent,
    LoadingComponent,
    DialogCustomComponent,
    DialogCustomWithTemplateComponent,
    FiltersComponent,
    FileInputComponent
  ],
  imports: [CommonModule, MaterialModule,
    FormsModule],
  exports: [TabletComponent, SnackbarComponent, LoadingComponent, FiltersComponent, FileInputComponent],
})
export class SharedModule { }
