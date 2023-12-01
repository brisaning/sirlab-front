import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametersTipofuentemovilComponent } from './parameters-tipofuentemovil.component';

describe('ParametersTipofuentemovilComponent', () => {
  let component: ParametersTipofuentemovilComponent;
  let fixture: ComponentFixture<ParametersTipofuentemovilComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametersTipofuentemovilComponent]
    });
    fixture = TestBed.createComponent(ParametersTipofuentemovilComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
