import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // Importa ReactiveFormsModule
import { FlexLayoutModule } from "@angular/flex-layout";

//Material
import { MaterialModule } from './material.module';

//custom
import { RoleDirective } from './diectives/role/role.directive';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { LayoutsModule } from './layouts/layouts.module';
import { NgxsModule } from '@ngxs/store';
import { NgxsLoggerPluginModule } from '@ngxs/logger-plugin';
import { NgxsReduxDevtoolsPluginModule } from '@ngxs/devtools-plugin';
import { NgxsStoragePluginModule } from '@ngxs/storage-plugin';
import { authsState } from 'src/app/state/auth/auth.state';

import { environment } from './environment/environment';
import { LocationStrategy, HashLocationStrategy, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UpdatepasswordComponent } from './components/updatepassword/updatepassword.component';
import { AddressFormatPipe } from './diectives/pipes/address-format.pipe';
import { VerCotizadorComponent } from './components/notRollAsigg/ver-cotizador/ver-cotizador.component';
import { dashboardOecModule } from "./components/dashboardOEC/dashboardOec.module";
import { SnackbarService } from './shared/snackbar/snackbar.service';
import { InactivityTimerInterceptor } from './core/interceptors/authtentications';
import { MiperfilComponent } from './components/miperfil/miperfil.component';
import { ConfirmDialogComponent } from './services/auth/confirmDialog.component';
import { MatDialogModule } from '@angular/material/dialog';
import { HttpHeadersInterceptor } from './core/interceptors/http-headers.interceptor';
import { RecaptchaModule } from 'ng-recaptcha';

@NgModule({
    declarations: [
        AppComponent,
        RoleDirective,
        UpdatepasswordComponent,
        AddressFormatPipe,
        VerCotizadorComponent,
        MiperfilComponent,
        ConfirmDialogComponent
    ],
    providers: [
        CurrencyPipe,
        { provide: LocationStrategy, useClass: HashLocationStrategy },
        SnackbarService,
        {
            provide: HTTP_INTERCEPTORS,
            useClass: HttpHeadersInterceptor,
            multi: true,
        },
        {
            provide: HTTP_INTERCEPTORS,
            useClass: InactivityTimerInterceptor,
            multi: true,
        },
    ],
    bootstrap: [AppComponent],
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        MaterialModule,
        LayoutsModule,
        HttpClientModule,
        ReactiveFormsModule,
        BrowserAnimationsModule,
        FlexLayoutModule,
        NgbModule,
        NgxsModule.forRoot([authsState], { developmentMode: !environment.production }),
        NgxsStoragePluginModule.forRoot(),
        NgxsLoggerPluginModule.forRoot({
            disabled: environment.production
        }),
        NgxsReduxDevtoolsPluginModule.forRoot({
            disabled: environment.production
        }),
        RouterModule.forRoot([]),
        dashboardOecModule,
        MatDialogModule,
        RecaptchaModule
    ]
})
export class AppModule { }
