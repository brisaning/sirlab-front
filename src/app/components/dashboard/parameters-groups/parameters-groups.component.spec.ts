import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersGroupsComponent } from './parameters-groups.component';

describe('ParametersGroupsComponent', () => {
  let component: ParametersGroupsComponent;
  let fixture: ComponentFixture<ParametersGroupsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersGroupsComponent]
    });
    fixture = TestBed.createComponent(ParametersGroupsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
