import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VariablesAsociadasComponent } from './variables-asociadas.component';

describe('VariablesAsociadasComponent', () => {
  let component: VariablesAsociadasComponent;
  let fixture: ComponentFixture<VariablesAsociadasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VariablesAsociadasComponent]
    });
    fixture = TestBed.createComponent(VariablesAsociadasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
