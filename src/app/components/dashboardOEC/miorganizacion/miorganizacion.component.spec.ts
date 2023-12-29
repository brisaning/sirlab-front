import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiorganizacionComponent } from './miorganizacion.component';

describe('MiorganizacionComponent', () => {
  let component: MiorganizacionComponent;
  let fixture: ComponentFixture<MiorganizacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MiorganizacionComponent]
    });
    fixture = TestBed.createComponent(MiorganizacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
