import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerCotizadorComponent } from './ver-cotizador.component';

describe('VerCotizadorComponent', () => {
  let component: VerCotizadorComponent;
  let fixture: ComponentFixture<VerCotizadorComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerCotizadorComponent]
    });
    fixture = TestBed.createComponent(VerCotizadorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
