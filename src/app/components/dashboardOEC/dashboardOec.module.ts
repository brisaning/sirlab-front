import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { dashboardOecRoutingModule } from './dashboardOec-routing.module';
import { dashboardOecComponent } from './dashboardOec.component';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { ForbiddenComponent } from '../forbidden/forbidden.component';
import { SimulatorComponent } from './simulator/simulator.component';
import { MatSelectModule } from '@angular/material/select';
import { MatGridListModule } from '@angular/material/grid-list';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { SharedModule } from 'src/app/shared/shared.module';
import { QuejasComponent } from './quejas/quejas.component';
import { DecimalPipe, NgFor } from '@angular/common';
@NgModule({
  declarations: [
    dashboardOecComponent,
    ForbiddenComponent,
    SimulatorComponent,
    QuejasComponent,
  ],
  imports: [
    CommonModule,
    DecimalPipe,
    NgFor,
    dashboardOecRoutingModule,
    LayoutsModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatGridListModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    ReactiveFormsModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatCheckboxModule,
    MatRadioModule,
    SharedModule,
  ],
})
export class dashboardOecModule {}
