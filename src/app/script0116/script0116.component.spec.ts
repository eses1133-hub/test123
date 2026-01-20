import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Script0116Component } from './script0116.component';

describe('Script0116Component', () => {
  let component: Script0116Component;
  let fixture: ComponentFixture<Script0116Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Script0116Component]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Script0116Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
