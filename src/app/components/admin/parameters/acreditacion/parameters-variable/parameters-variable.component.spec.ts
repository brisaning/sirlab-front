import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersVariableComponent } from './parameters-variable.component';

describe('ParametersVariableComponent', () => {
  let component: ParametersVariableComponent;
  let fixture: ComponentFixture<ParametersVariableComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersVariableComponent]
    });
    fixture = TestBed.createComponent(ParametersVariableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
