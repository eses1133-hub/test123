import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0114Component } from './script0114.component';

describe('Script0114Component', () => {
  let component: Script0114Component;
  let fixture: ComponentFixture<Script0114Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0114Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0114Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
