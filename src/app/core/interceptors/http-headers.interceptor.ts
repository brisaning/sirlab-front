import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { Store } from '@ngxs/store';
import { authsState } from 'src/app/state/auth/auth.state';

@Injectable()
export class HttpHeadersInterceptor implements HttpInterceptor {

  constructor(private store: Store) { }

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {

    const excludedRoutes = [
      '/Api/Usuarios/Autentication',
      '/Api/Usuarios/ValidateOnlyUser',
      '/Api/Usuarios/GetAllTipoDocumento',
      '/Api/Usuarios/GetAllCiudad',
      '/Api/Usuarios/remenber',
      '/Api/ParametroGeneral/GetByParameter',
    ];

    const isExcludedRoute = excludedRoutes.some(route =>
      request.url.includes(route)
    );

    request = this.setContentType(request);

    if (isExcludedRoute) {
      return next.handle(request);
    }

    const userSession = this.store.selectSnapshot(authsState).result;

    if (!userSession) return next.handle(request);

    if (userSession.idUser !== 0 && userSession.token !== '') {
      let authorization = `Bearer ${userSession.token}`;
      request = this.setToken(request, authorization);
    }

    return next.handle(request);
  }

  private setContentType(req: HttpRequest<any>) {
    return req.clone({
      setHeaders: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
      },
    });
  }

  private setToken(req: HttpRequest<any>, token: string) {
    return req.clone({
      setHeaders: {
        'Authorization': `${token}`,
      },
    });
  }
}
