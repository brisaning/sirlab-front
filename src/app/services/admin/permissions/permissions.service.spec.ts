import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { PermissionsService } from './permissions.service';

describe('PermissionsService', () => {
  let service: PermissionsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [PermissionsService],
    });

    service = TestBed.inject(PermissionsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all permissions', () => {
    const mockResponse = {
      "isSuccess": true,
      "messages": "Proceso realizado éxitosamente",
      "result": [
        {
          "idAccesos": 1,
          "descripcion": "Consultar",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        },
        {
          "idAccesos": 2,
          "descripcion": "Aprobar oficios",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        },
        {
          "idAccesos": 3,
          "descripcion": "Comunicar oficios",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        },
        {
          "idAccesos": 4,
          "descripcion": "Asignar solicitud administrativa",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        },
        {
          "idAccesos": 5,
          "descripcion": "Generar orden de cotización",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        },
        {
          "idAccesos": 6,
          "descripcion": "Cargar orden de cotización",
          "detalle": null,
          "messages": null,
          "isSuccess": false
        }
      ]
    };

    service.getPermissions().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/GetAllPermisos`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should retrieve permissions by ID', () => {
    const idPermiso = 1;
    const idModulo = 2;
    const mockResponse = {
      "isSuccess": false,
      "messages": null,
      "result": [{
        "idAccesos": 1,
        "descripcion": "Consultar",
        "detalle": null,
        "messages": null,
        "isSuccess": false
      }]
    };

    service.GetPermissionsById(idPermiso, idModulo).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/GetPermisoById/${idModulo}?idPermiso=%${idPermiso}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should register permissions', () => {
    const mockData = { /* tus datos de prueba aquí */ };
    const mockResponse = { /* tu respuesta simulada aquí */ };

    service.registerPermissions(mockData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/InsertPermiso`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });

  it('should edit permissions', () => {
    const mockData = { /* tus datos de prueba aquí */ };
    const mockResponse = { /* tu respuesta simulada aquí */ };

    service.editPermissions(mockData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/EditPermiso`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });
});
