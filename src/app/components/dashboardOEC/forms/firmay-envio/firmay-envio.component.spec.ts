import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FirmayEnvioComponent } from './firmay-envio.component';

describe('FirmayEnvioComponent', () => {
  let component: FirmayEnvioComponent;
  let fixture: ComponentFixture<FirmayEnvioComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FirmayEnvioComponent]
    });
    fixture = TestBed.createComponent(FirmayEnvioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
