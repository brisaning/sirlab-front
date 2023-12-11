import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersMethodComponent } from './parameters-method.component';

describe('ParametersMethodComponent', () => {
  let component: ParametersMethodComponent;
  let fixture: ComponentFixture<ParametersMethodComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersMethodComponent]
    });
    fixture = TestBed.createComponent(ParametersMethodComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
