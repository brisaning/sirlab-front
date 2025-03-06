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

  it('should initialize with years from 2019 to 2024', () => {
    expect(component.availableYears).toEqual([2019, 2020, 2021, 2022, 2023, 2024]);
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
});
