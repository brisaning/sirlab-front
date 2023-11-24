import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersTechnicalComponent } from './parameters-technical.component';

describe('ParametersTechnicalComponent', () => {
  let component: ParametersTechnicalComponent;
  let fixture: ComponentFixture<ParametersTechnicalComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersTechnicalComponent]
    });
    fixture = TestBed.createComponent(ParametersTechnicalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
