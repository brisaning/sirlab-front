import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DialogCustomWithTemplateComponent } from './dialog-custom-with-template.component';

describe('DialogCustomWithTemplateComponent', () => {
  let component: DialogCustomWithTemplateComponent;
  let fixture: ComponentFixture<DialogCustomWithTemplateComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DialogCustomWithTemplateComponent]
    });
    fixture = TestBed.createComponent(DialogCustomWithTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
