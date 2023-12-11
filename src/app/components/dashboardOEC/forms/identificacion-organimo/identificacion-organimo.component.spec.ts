import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IdentificacionOrganimoComponent } from './identificacion-organimo.component';

describe('IdentificacionOrganimoComponent', () => {
  let component: IdentificacionOrganimoComponent;
  let fixture: ComponentFixture<IdentificacionOrganimoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [IdentificacionOrganimoComponent]
    });
    fixture = TestBed.createComponent(IdentificacionOrganimoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
