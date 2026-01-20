import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuestionaireChartComponent } from './questionaire-chart.component';

describe('QuestionaireChartComponent', () => {
  let component: QuestionaireChartComponent;
  let fixture: ComponentFixture<QuestionaireChartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuestionaireChartComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestionaireChartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
