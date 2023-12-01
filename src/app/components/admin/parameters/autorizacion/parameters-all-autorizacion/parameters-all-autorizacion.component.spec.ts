import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersAllAutorizacionComponent } from './parameters-all-autorizacion.component';

describe('ParametersAllAutorizacionComponent', () => {
  let component: ParametersAllAutorizacionComponent;
  let fixture: ComponentFixture<ParametersAllAutorizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersAllAutorizacionComponent]
    });
    fixture = TestBed.createComponent(ParametersAllAutorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
