import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [UsersService],
    });

    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all users', () => {
    const mockResponse = {
      "isSuccess": true,
      "messages": "Proceso realizado éxitosamente.",
      "result": [
        {
          "idUsuario": 10,
          "fechaRegistro": "2023-10-19T15:09:06.444843",
          "nombres": "Andres                                                                                              ",
          "apellidos": "Andrade                                                                                             ",
          "idTipoDocumento": 0,
          "numeroDocumento": 1098802870,
          "correoElectronico": "a4.28.1997@gmail.com                                                                                ",
          "idCiudad": 876,
          "estado": 0,
          "descEstado": "Inactivo",
          "autorizoCorreo": 0,
          "autorizoTratamiento": 0,
          "validado": 0,
          "contraseña": "qKwGWKJFdv                                                                                          ",
          "idOrganizacion": 876,
          "imagen": "",
          "messages": null,
          "isSuccess": false
        },
        {
          "idUsuario": 12,
          "fechaRegistro": "2023-10-20T04:11:21.597927",
          "nombres": "Cindy                                                                                               ",
          "apellidos": "Herrera                                                                                             ",
          "idTipoDocumento": 0,
          "numeroDocumento": 123456789,
          "correoElectronico": "cmherreraa89@gmail.com                                                                              ",
          "idCiudad": 1,
          "estado": 0,
          "descEstado": "Inactivo",
          "autorizoCorreo": 1,
          "autorizoTratamiento": 1,
          "validado": 0,
          "contraseña": "sckAldbdBi                                                                                          ",
          "idOrganizacion": 1,
          "imagen": "",
          "messages": null,
          "isSuccess": false
        }
      ]
    }

    service.GetAllUser().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Usuarios/GetAllUser`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  // Puedes agregar más pruebas según sea necesario para otros métodos del servicio
});
