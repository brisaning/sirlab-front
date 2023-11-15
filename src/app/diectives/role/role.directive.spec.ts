import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Component } from '@angular/core';
import { RoleDirective } from './role.directive';

@Component({
  template: `
    <div *appRole="'admin'">Contenido visible para el rol 'admin'</div>
    <div *appRole="'user'">Contenido visible para el rol 'user'</div>
  `,
})
class TestComponent {}

describe('RoleDirective', () => {
  let fixture: ComponentFixture<TestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [RoleDirective, TestComponent],
    });

    fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
  });

  it('should create an instance', () => {
    const directive = new RoleDirective(null!, null!);
    expect(directive).toBeTruthy();
  });


});
