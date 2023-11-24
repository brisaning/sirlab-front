import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestiondocComponent } from './gestiondoc.component';

describe('GestiondocComponent', () => {
  let component: GestiondocComponent;
  let fixture: ComponentFixture<GestiondocComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GestiondocComponent]
    });
    fixture = TestBed.createComponent(GestiondocComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
