import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersComponentsComponent } from './parameters-components.component';

describe('ParametersComponentsComponent', () => {
  let component: ParametersComponentsComponent;
  let fixture: ComponentFixture<ParametersComponentsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersComponentsComponent]
    });
    fixture = TestBed.createComponent(ParametersComponentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
