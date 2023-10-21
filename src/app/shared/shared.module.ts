import { NgModule } from '@angular/core';
import { TabletComponent } from './tablet/tablet.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';



@NgModule({
  declarations: [

    TabletComponent
  ],
  imports: [
    CommonModule,
    MaterialModule
  ],
  exports: [
    TabletComponent,
    MaterialModule
  ]
})
export class SharedModule { }
