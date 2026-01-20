import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionaireReadComponent } from './questionaire-read.component';

describe('QuestionaireReadComponent', () => {
  let component: QuestionaireReadComponent;
  let fixture: ComponentFixture<QuestionaireReadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionaireReadComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionaireReadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
