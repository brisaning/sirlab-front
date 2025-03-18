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
import { CalendarComponent } from './calendar/calendar.component';
import { CalendarModule, DateAdapter } from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { Base64ToFileComponent } from './base64-to-file/base64-to-file.component';
import { OnlyDigitsDirective } from './directives/only-digits.directive';
import { TextOnlyDirective } from './directives/text-only.directive';

@NgModule({
  declarations: [
    TabletComponent,
    SnackbarComponent,
    LoadingComponent,
    DialogCustomComponent,
    DialogCustomWithTemplateComponent,
    FiltersComponent,
    FileInputComponent,
    CalendarComponent,
    Base64ToFileComponent,
    OnlyDigitsDirective,
    TextOnlyDirective
  ],
  imports: [
    CommonModule, 
    MaterialModule, 
    FormsModule, 
    CalendarModule.forRoot({
      provide: DateAdapter,
      useFactory: adapterFactory,
    })
  ],
  exports: [
    TabletComponent, 
    SnackbarComponent, 
    LoadingComponent, 
    FiltersComponent, 
    FileInputComponent, 
    CalendarComponent, 
    Base64ToFileComponent,
    OnlyDigitsDirective,
    TextOnlyDirective
  ],
})
export class SharedModule { }
