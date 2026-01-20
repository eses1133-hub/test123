import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeRouterComponent } from './practice-router.component';

describe('PracticeRouterComponent', () => {
  let component: PracticeRouterComponent;
  let fixture: ComponentFixture<PracticeRouterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeRouterComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticeRouterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
