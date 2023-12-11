import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersTarifasComponent } from './parameters-tarifas.component';

describe('ParametersTarifasComponent', () => {
  let component: ParametersTarifasComponent;
  let fixture: ComponentFixture<ParametersTarifasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersTarifasComponent]
    });
    fixture = TestBed.createComponent(ParametersTarifasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
