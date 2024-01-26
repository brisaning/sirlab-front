import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultarAcreditacionComponent } from './consultar-acreditacion.component';

describe('ConsultarComponent', () => {
  let component: ConsultarAcreditacionComponent;
  let fixture: ComponentFixture<ConsultarAcreditacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConsultarAcreditacionComponent]
    });
    fixture = TestBed.createComponent(ConsultarAcreditacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
