import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DialogCustomComponent } from '../dialog-custom/dialog-custom.component';
import { DialogModel } from '../dialog-model';

describe('DialogCustomComponent', () => {
  let component: DialogCustomComponent;
  let fixture: ComponentFixture<DialogCustomComponent>;

  const mockDialogData: DialogModel = { title: 'titulo', content: 'ejemplo de contenido de una modal'};

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DialogCustomComponent],
      imports: [MatDialogModule],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData }
      ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DialogCustomComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should have the correct data', () => {
    expect(component.data).toEqual(mockDialogData);
  });

  // Puedes agregar más pruebas según sea necesario
});
