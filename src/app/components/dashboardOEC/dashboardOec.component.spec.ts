import { ComponentFixture, TestBed } from '@angular/core/testing';

import { dashboardOecComponent } from './dashboardOec.component';

describe('dashboardOecComponent', () => {
  let component: dashboardOecComponent;
  let fixture: ComponentFixture<dashboardOecComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [dashboardOecComponent]
    });
    fixture = TestBed.createComponent(dashboardOecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
