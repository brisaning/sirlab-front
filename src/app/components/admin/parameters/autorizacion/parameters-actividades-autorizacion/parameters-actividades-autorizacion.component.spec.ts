import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersActividadesAutorizacionComponent } from './parameters-actividades-autorizacion.component';

describe('ParametersActividadesAutorizacionComponent', () => {
  let component: ParametersActividadesAutorizacionComponent;
  let fixture: ComponentFixture<ParametersActividadesAutorizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersActividadesAutorizacionComponent]
    });
    fixture = TestBed.createComponent(ParametersActividadesAutorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
