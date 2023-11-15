import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { SnackbarComponent } from './snackbar.component';

describe('SnackbarComponent', () => {
  let component: SnackbarComponent;
  let fixture: ComponentFixture<SnackbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SnackbarComponent],
      imports: [MatSnackBarModule, BrowserAnimationsModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SnackbarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open success snackbar', () => {
    spyOn(component['_snackBar'], 'open');

    component.openSuccessSnackBar();

    expect(component['_snackBar'].open).toHaveBeenCalledWith(
      component.message,
      component.action,
      {
        verticalPosition: 'top',
        horizontalPosition: 'center',
        duration: 3000,
        panelClass: component.panelClass,
      }
    );
  });

  // Puedes agregar más pruebas según sea necesario
});
