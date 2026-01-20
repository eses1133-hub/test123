import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0119Component } from './script0119.component';

describe('Script0119Component', () => {
  let component: Script0119Component;
  let fixture: ComponentFixture<Script0119Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0119Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0119Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
