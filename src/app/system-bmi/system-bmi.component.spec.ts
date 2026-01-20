import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemBmiComponent } from './system-bmi.component';

describe('SystemBmiComponent', () => {
  let component: SystemBmiComponent;
  let fixture: ComponentFixture<SystemBmiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SystemBmiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SystemBmiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
