import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersMetodosAutorizacionComponent } from './parameters-metodos-autorizacion.component';

describe('ParametersMetodosAutorizacionComponent', () => {
  let component: ParametersMetodosAutorizacionComponent;
  let fixture: ComponentFixture<ParametersMetodosAutorizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersMetodosAutorizacionComponent]
    });
    fixture = TestBed.createComponent(ParametersMetodosAutorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
