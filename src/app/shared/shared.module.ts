import { NgModule } from '@angular/core';
import { TabletComponent } from './tablet/tablet.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { SnackbarComponent } from './snackbar/snackbar.component';
import { LoadingComponent } from './loading/loading.component';



@NgModule({
  declarations: [

    TabletComponent,
      SnackbarComponent,
      LoadingComponent
  ],
  imports: [
    CommonModule,
    MaterialModule
  ],
  exports: [
    TabletComponent,
    SnackbarComponent,
    LoadingComponent
  ]
})
export class SharedModule { }
