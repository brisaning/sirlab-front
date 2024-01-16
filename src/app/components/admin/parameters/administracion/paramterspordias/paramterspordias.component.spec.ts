import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParamterspordiasComponent } from './paramterspordias.component';

describe('ParamterspordiasComponent', () => {
  let component: ParamterspordiasComponent;
  let fixture: ComponentFixture<ParamterspordiasComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParamterspordiasComponent]
    });
    fixture = TestBed.createComponent(ParamterspordiasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
