import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcreditacionComponent } from './acreditacion.component';

describe('AcreditacionComponent', () => {
  let component: AcreditacionComponent;
  let fixture: ComponentFixture<AcreditacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AcreditacionComponent]
    });
    fixture = TestBed.createComponent(AcreditacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
