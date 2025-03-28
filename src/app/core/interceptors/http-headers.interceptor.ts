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

  constructor(private store: Store) {}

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
    
    if (isExcludedRoute) {
      return next.handle(request);
    }

    const userSession = this.store.selectSnapshot(authsState).result;

    if (!userSession) return next.handle(request);

    if (userSession.idUser !== 0 && userSession.token !== '') {
      let authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJJZFVzdWFyaW8iOiI0IiwiQ29ycmVvRWxlY3Ryb25pY28iOiJoZXJyYW1pZW50YXNlbXByZXNhcmlhbGVzQGdtYWlsLmNvbSIsIk5vbWJyZUNvbXBsZXRvIjoiVklDVE9SIEFBTkRSQURFIFBBUlJBIiwiT3JnYW5pemFjaW9uIjoiMjQ4IiwiZXhwIjoxNzQzMTk0MzU3LCJpc3MiOiJTaXJsYWJBcGkiLCJhdWQiOiJTaXJsYWJBcGlBdWRpZW5jZSJ9.yHchPQdAUtlKhLsgMhK7l9vUUPEivWYqAMLdWir6xnY`;
      request = this.addHeaders(request, authorization);
    }
    
    return next.handle(request);
  }

  private addHeaders(req: HttpRequest<any>, token: string) {
    return req.clone({
        setHeaders: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `${token}`,
        },
    });
}
}
