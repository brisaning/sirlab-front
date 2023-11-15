import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { dashboardOecComponent } from './dashboardOec.component';

describe('dashboardOecComponent', () => {
  let component: dashboardOecComponent;
  let fixture: ComponentFixture<dashboardOecComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [dashboardOecComponent],
      imports: [RouterTestingModule],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(dashboardOecComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate to simulator when btnSimulator is called', () => {
    spyOn(router, 'navigate');
    component.btnSimulator();
    expect(router.navigate).toHaveBeenCalledWith(['/Langing/simulator']);
  });

});
