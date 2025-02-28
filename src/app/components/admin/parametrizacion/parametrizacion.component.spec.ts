import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { ParametrizacionComponent } from './parametrizacion.component';

describe('ParametrizacionComponent', () => {
  let component: ParametrizacionComponent;
  let fixture: ComponentFixture<ParametrizacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ParametrizacionComponent]
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParametrizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with current year selected', () => {
    const currentYear = new Date().getFullYear();
    expect(component.configForm.get('year')?.value).toEqual(currentYear);
  });

  it('should validate terms URL', () => {
    const termsUrlControl = component.configForm.get('termsUrl');
    
    termsUrlControl?.setValue('not-a-url');
    expect(termsUrlControl?.valid).toBeFalsy();
    
    termsUrlControl?.setValue('https://example.com/terms');
    expect(termsUrlControl?.valid).toBeTruthy();
  });

  it('should validate minimum wage value', () => {
    const wageControl = component.configForm.get('minimumWage');
    
    wageControl?.setValue(-100);
    expect(wageControl?.valid).toBeFalsy();
    
    wageControl?.setValue(1000000);
    expect(wageControl?.valid).toBeTruthy();
  });

  it('should add a new year to available years', () => {
    const initialYearsCount = component.availableYears.length;
    
    component.configForm.patchValue({
      newYear: 2030,
      newYearWage: 1500000
    });
    
    component.addNewYear();
    
    expect(component.availableYears.length).toEqual(initialYearsCount + 1);
    expect(component.availableYears).toContain(2030);
  });

  it('should not add duplicate years', () => {
    const currentYear = new Date().getFullYear();
    const initialYearsCount = component.availableYears.length;
    
    component.configForm.patchValue({
      newYear: currentYear, // This year already exists
      newYearWage: 1500000
    });
    
    component.addNewYear();
    
    expect(component.availableYears.length).toEqual(initialYearsCount);
    expect(component.yearExistsError).toBeTruthy();
  });
});