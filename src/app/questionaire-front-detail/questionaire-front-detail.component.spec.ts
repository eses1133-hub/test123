import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionaireFrontDetailComponent } from './questionaire-front-detail.component';

describe('QuestionaireFrontDetailComponent', () => {
  let component: QuestionaireFrontDetailComponent;
  let fixture: ComponentFixture<QuestionaireFrontDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionaireFrontDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionaireFrontDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
