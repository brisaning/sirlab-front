import { NgModule } from '@angular/core';
import { TabletComponent } from './tablet/tablet.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { SnackbarComponent } from './snackbar/snackbar.component';
import { LoadingComponent } from './loading/loading.component';
import { ModalComponent } from './modal/modal.component';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    TabletComponent,
    SnackbarComponent,
    LoadingComponent,
    ModalComponent,
  ],
  imports: [CommonModule, MaterialModule, ReactiveFormsModule],
  exports: [TabletComponent, SnackbarComponent, LoadingComponent],
})
export class SharedModule {}
