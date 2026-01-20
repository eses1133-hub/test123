import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0120Component } from './script0120.component';

describe('Script0120Component', () => {
  let component: Script0120Component;
  let fixture: ComponentFixture<Script0120Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0120Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0120Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
