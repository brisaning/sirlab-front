import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultarAutorizacionComponent } from './consultar-autorizacion.component';

describe('ConsultarComponent', () => {
  let component: ConsultarAutorizacionComponent;
  let fixture: ComponentFixture<ConsultarAutorizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConsultarAutorizacionComponent]
    });
    fixture = TestBed.createComponent(ConsultarAutorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
