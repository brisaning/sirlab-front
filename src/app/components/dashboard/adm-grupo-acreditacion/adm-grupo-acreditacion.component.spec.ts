import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdmGrupoAcreditacionComponent } from './adm-grupo-acreditacion.component';

describe('AdmGrupoAcreditacionComponent', () => {
  let component: AdmGrupoAcreditacionComponent;
  let fixture: ComponentFixture<AdmGrupoAcreditacionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdmGrupoAcreditacionComponent]
    });
    fixture = TestBed.createComponent(AdmGrupoAcreditacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
