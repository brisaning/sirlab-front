import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlcanceComponent } from './alcance.component';

describe('AlcanceComponent', () => {
  let component: AlcanceComponent;
  let fixture: ComponentFixture<AlcanceComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AlcanceComponent]
    });
    fixture = TestBed.createComponent(AlcanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
