import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { NgxsModule, Store } from '@ngxs/store';
import { AuthService } from './auth.service';
import { LoginAction, LogoutAction } from '../../state/auth/auth.actions';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let store: Store;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, NgxsModule.forRoot()],
      providers: [AuthService, Store],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    store = TestBed.inject(Store);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login successfully', () => {
    const mockResponse = {
      "isSuccess": false,
      "messages": "Contraseña incorrecta",
      "result": {
        "token": null,
        "nombres": null,
        "apellidos": null,
        "messages": "Contraseña incorrecta",
        "isSuccess": false,
        "validado": 0,
        "activo": 0,
        "rols": null,
        "accesos": null
      }
    };


    const email = 'herramientasempresariales@gmail.com';
    const password = 'V4l3nt1n4';

    // Mockear la acción de login
    spyOn(store, 'dispatch').and.callThrough();



    const req = httpMock.expectOne(`${service.apiUrl}Usuarios/Autentication/${email}/${password}/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should logout successfully', () => {
    spyOn(store, 'dispatch').and.callThrough();

    service.logout();


  });

});
