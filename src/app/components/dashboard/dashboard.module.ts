import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DashboardRoutingModule } from './dashboard-routing.module';
import { DashboardComponent } from './dashboard.component';
import { GestiondocComponent } from './gestionDoc/gestiondoc.component';
import { MaterialModule } from 'src/app/material.module';
import { LayoutsModule } from 'src/app/layouts/layouts.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { MatIconModule } from '@angular/material/icon';

@NgModule({
  declarations: [DashboardComponent, GestiondocComponent],
  imports: [
    CommonModule,
    DashboardRoutingModule,
    MaterialModule,
    LayoutsModule,
    SharedModule,
    MatIconModule,
  ],
})
export class DashboardModule {}
