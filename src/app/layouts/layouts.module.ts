import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';

import { CommonModule } from '@angular/common';
import { MainComponent } from './main/main.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MaterialModule } from '../material.module';
import { SecondaryMenuComponent } from './secondary-menu/secondary-menu.component';
import { BreadcrumbsComponent } from './breadcrumbs/breadcrumbs.component';
import { PreFooterComponent } from './pre-footer/pre-footer.component';

@NgModule({
  declarations: [
    MainComponent,
    FooterComponent,
    HeaderComponent,
    SidebarComponent,
    SecondaryMenuComponent,
    BreadcrumbsComponent,
    PreFooterComponent,
  ],
  imports: [
    RouterModule,
    CommonModule,
    MaterialModule
  ],
  exports: [
    MainComponent,
    FooterComponent,
    HeaderComponent,
    SidebarComponent,
    SecondaryMenuComponent,
    BreadcrumbsComponent,
    PreFooterComponent
  ]
})
export class LayoutsModule { }
