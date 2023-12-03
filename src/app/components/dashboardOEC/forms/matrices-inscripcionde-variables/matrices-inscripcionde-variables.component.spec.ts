import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatricesInscripciondeVariablesComponent } from './matrices-inscripcionde-variables.component';

describe('MatricesInscripciondeVariablesComponent', () => {
  let component: MatricesInscripciondeVariablesComponent;
  let fixture: ComponentFixture<MatricesInscripciondeVariablesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MatricesInscripciondeVariablesComponent]
    });
    fixture = TestBed.createComponent(MatricesInscripciondeVariablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
