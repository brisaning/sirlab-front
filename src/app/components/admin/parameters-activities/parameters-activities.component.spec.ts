import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersActivitiesComponent } from './parameters-activities.component';

describe('ParametersActivitiesComponent', () => {
  let component: ParametersActivitiesComponent;
  let fixture: ComponentFixture<ParametersActivitiesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersActivitiesComponent]
    });
    fixture = TestBed.createComponent(ParametersActivitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
