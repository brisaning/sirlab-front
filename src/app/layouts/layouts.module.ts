import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainComponent } from './main/main.component';
import { FooterComponent } from './footer/footer.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { MaterialModule } from '../material.module';
import { SecondaryMenuComponent } from './secondary-menu/secondary-menu.component';

@NgModule({
  declarations: [
    MainComponent,
    FooterComponent,
    HeaderComponent,
    SidebarComponent,
    SecondaryMenuComponent,
  ],
  imports: [
    CommonModule,
    MaterialModule
  ],
  exports: [
    MainComponent,
    FooterComponent,
    HeaderComponent,
    SidebarComponent,
    SecondaryMenuComponent
  ]
})
export class LayoutsModule { }
