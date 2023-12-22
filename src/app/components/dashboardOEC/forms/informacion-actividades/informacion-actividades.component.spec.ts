import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformacionActividadesComponent } from './informacion-actividades.component';

describe('InformacionActividadesComponent', () => {
  let component: InformacionActividadesComponent;
  let fixture: ComponentFixture<InformacionActividadesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InformacionActividadesComponent]
    });
    fixture = TestBed.createComponent(InformacionActividadesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
