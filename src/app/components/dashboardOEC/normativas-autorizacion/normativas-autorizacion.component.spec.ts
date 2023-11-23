import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NormativasAutorizacionComponent } from './normativas-autorizacion.component';

describe('NormativasAutorizacionComponent', () => {
  let component: NormativasAutorizacionComponent;
  let fixture: ComponentFixture<NormativasAutorizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NormativasAutorizacionComponent]
    });
    fixture = TestBed.createComponent(NormativasAutorizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
