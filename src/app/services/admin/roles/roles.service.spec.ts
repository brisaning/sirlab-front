import { TestBed, inject } from '@angular/core/testing';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { RolesService } from './roles.service';

describe('RolesService', () => {
  let service: RolesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [RolesService],
    });

    service = TestBed.inject(RolesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all roles', () => {
    const mockResponse = {
      isSuccess: true,
      messages: 'Proceso realizado éxitosamente',
      result: [
        {
          idRol: 1,
          descripcion: 'Administrador',
          detalle: '',
          messages: null,
          isSuccess: false,
        },
      ],
    };

    service.getRoles().subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Rol/GetAllRoles`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should retrieve a role by ID', () => {
    const idRol = 1;
    const mockResponse = {
      isSuccess: false,
      messages: null,
      result: [
        {
          idRol: 1,
          descripcion: 'Administrador',
          detalle: '',
          messages: null,
          isSuccess: false,
        },
      ],
    };

    service.GetRolById(idRol).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Rols/GetRolById/${idRol}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should register a role', () => {
    const mockData = {
      idRol: 0,
      descripcion: 'string',
      detalle: 'string',
      messages: 'string',
      isSuccess: true,
    };
    const mockResponse = {
      isSuccess: true,
      messages: 'Proceso realizado éxitosamente',
      result: [
        {
          idRol: 1,
          descripcion: 'Administrador',
          detalle: '',
          messages: null,
          isSuccess: false,
        },
      ],
    };

    service.registerRol(mockData).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Rol/InsertRol`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });

  it('should edit a role', () => {
    const mockData = {
      "idRol": 0,
      "descripcion": "string",
      "detalle": "string",
      "messages": "string",
      "isSuccess": true
    };
    const mockResponse = {
      "isSuccess": false,
      "messages": "Rol no existe",
      "result": {
        "idRol": 0,
        "descripcion": "string",
        "detalle": "string",
        "messages": "Rol no existe",
        "isSuccess": false
      }
    };

    service.editRol(mockData).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Rol/EditRol`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });

  // Agrega más pruebas según sea necesario para los demás métodos del servicio
});
