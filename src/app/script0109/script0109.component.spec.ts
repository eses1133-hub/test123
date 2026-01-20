import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0109Component } from './script0109.component';

describe('Script0109Component', () => {
  let component: Script0109Component;
  let fixture: ComponentFixture<Script0109Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0109Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0109Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
