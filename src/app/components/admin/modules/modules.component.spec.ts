import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { ModulesComponent } from './modules.component';
import { ModulesService } from 'src/app/services/admin/modules/modules.service';
import { TabletComponent } from 'src/app/shared/tablet/tablet.component';
import { DialogService } from 'src/app/shared/dialogCustom/dialog.service';

describe('ModulesComponent', () => {
  let component: ModulesComponent;
  let fixture: ComponentFixture<ModulesComponent>;
  let mockModulesService: jasmine.SpyObj<ModulesService>;
  let mockDialogService: jasmine.SpyObj<DialogService>;

  beforeEach(() => {
    mockModulesService = jasmine.createSpyObj('ModulesService', ['GetAllModulos']);
    mockDialogService = jasmine.createSpyObj('DialogService', ['openDialog']);

    TestBed.configureTestingModule({
      declarations: [ModulesComponent, TabletComponent],
      imports: [
        FormsModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatTableModule,
        BrowserAnimationsModule,
      ],
      providers: [
        { provide: ModulesService, useValue: mockModulesService },
        { provide: DialogService, useValue: mockDialogService },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ModulesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fetch modules on ngOnInit', () => {
    const mockResponse = {
      "isSuccess": true,
      "messages": "Proceso realizado éxitosamente",
      "result": [
        {
          "idOpciones": 2,
          "descripcion": "Autorización",
          "messages": null,
          "isSuccess": false
        }
      ]
    };
    mockModulesService.GetAllModulos.and.returnValue(of(mockResponse));

    component.ngOnInit();

    expect(component.data).toEqual([{ descripcion: 'Module 1', id: 1 }]);
  });

  it('should filter modules onSearch', () => {
    component.dataStatic = [
      { descripcion: 'Module 1', id: 1 },
      { descripcion: 'Module 2', id: 2 },
    ];

    component.searchTerm = 'Module 1';
    component.onSearch();

    expect(component.data).toEqual([{ descripcion: 'Module 1', id: 1 }]);
  });

  it('should handle action', () => {
    const mockActionElement = { element: { descripcion: 'Module 1', id: 1 } };
    component.handleAction(mockActionElement);

    expect(component.name).toBe('Module 1');
    expect(component.descr).toBe('Module 1');
  });

});
