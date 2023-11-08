import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersArraysComponent } from './parameters-arrays.component';

describe('ParametersArraysComponent', () => {
  let component: ParametersArraysComponent;
  let fixture: ComponentFixture<ParametersArraysComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersArraysComponent]
    });
    fixture = TestBed.createComponent(ParametersArraysComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
