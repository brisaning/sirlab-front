import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrevencionConflictosInteresComponent } from './prevencion-conflictos-interes.component';

describe('PrevencionConflictosInteresComponent', () => {
  let component: PrevencionConflictosInteresComponent;
  let fixture: ComponentFixture<PrevencionConflictosInteresComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PrevencionConflictosInteresComponent]
    });
    fixture = TestBed.createComponent(PrevencionConflictosInteresComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
