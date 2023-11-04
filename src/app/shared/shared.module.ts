import { NgModule } from '@angular/core';
import { TabletComponent } from './tablet/tablet.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { SnackbarComponent } from './snackbar/snackbar.component';
import { LoadingComponent } from './loading/loading.component';
import { ModalComponent } from './modal/modal.component';
import { DialogCustomComponent } from './dialogCustom/dialog-custom/dialog-custom.component';
import { DialogCustomWithTemplateComponent } from './dialogCustom/dialog-custom-with-template/dialog-custom-with-template.component';

@NgModule({
  declarations: [
    TabletComponent,
    SnackbarComponent,
    LoadingComponent,
    ModalComponent,
    DialogCustomComponent,
    DialogCustomWithTemplateComponent,
  ],
  imports: [CommonModule, MaterialModule],
  exports: [TabletComponent, SnackbarComponent, LoadingComponent],
})
export class SharedModule {}
