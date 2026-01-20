import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0115Component } from './script0115.component';

describe('Script0115Component', () => {
  let component: Script0115Component;
  let fixture: ComponentFixture<Script0115Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0115Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0115Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
