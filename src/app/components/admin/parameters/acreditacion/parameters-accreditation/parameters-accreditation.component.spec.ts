import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersAccreditationComponent } from './parameters-accreditation.component';

describe('ParametersAccreditationComponent', () => {
  let component: ParametersAccreditationComponent;
  let fixture: ComponentFixture<ParametersAccreditationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersAccreditationComponent]
    });
    fixture = TestBed.createComponent(ParametersAccreditationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
