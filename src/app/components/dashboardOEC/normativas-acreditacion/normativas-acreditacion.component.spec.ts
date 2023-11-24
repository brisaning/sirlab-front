import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NormativasAcreditacionComponent } from './normativas-acreditacion.component';

describe('NormativasAcreditacionComponent', () => {
  let component: NormativasAcreditacionComponent;
  let fixture: ComponentFixture<NormativasAcreditacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NormativasAcreditacionComponent]
    });
    fixture = TestBed.createComponent(NormativasAcreditacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
