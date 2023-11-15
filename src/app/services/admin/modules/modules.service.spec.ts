import { TestBed, inject } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ModulesService } from './modules.service';
import { environment } from 'src/app/environment/environment ';

describe('ModulesService', () => {
  let service: ModulesService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ModulesService],
    });

    service = TestBed.inject(ModulesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve all modules', () => {
    const mockResponse = {
      "isSuccess": true,
      "messages": "Proceso realizado éxitosamente",
      "result": [
        {
          "idOpciones": 2,
          "descripcion": "Autorización",
          "messages": null,
          "isSuccess": false
        },
        {
          "idOpciones": 3,
          "descripcion": "Consultar solicitud",
          "messages": null,
          "isSuccess": false
        },
        {
          "idOpciones": 4,
          "descripcion": "Quejas",
          "messages": null,
          "isSuccess": false
        },
        {
          "idOpciones": 1,
          "descripcion": "Acreditación 1",
          "messages": null,
          "isSuccess": false
        }
      ]
    };

    const apiUrl = environment.urlBase;

    service.GetAllModulos().subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/GetAllModulos`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should retrieve a module by ID', () => {
    const moduleId = 1;
    const mockResponse = {
      "isSuccess": false,
      "messages": null,
      "result": {
        "idOpciones": 1,
        "descripcion": "Acreditación 1",
        "messages": null,
        "isSuccess": false
      }
    };

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/GetModuloById/${moduleId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should register a module', () => {
    const mockData = { /* tus datos de prueba aquí */ };
    const mockResponse = { /* tu respuesta simulada aquí */ };

    service.registerModule(mockData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/InsertModulo`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });

  it('should edit a module', () => {
    const mockData = { /* tus datos de prueba aquí */ };
    const mockResponse = { /* tu respuesta simulada aquí */ };

    service.editModule(mockData).subscribe(response => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${service.apiUrl}Permisos/EditModulo`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(JSON.stringify(mockData));
    req.flush(mockResponse);
  });
});
