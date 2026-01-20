import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PracticeHtmlComponent } from './practice-html.component';

describe('PracticeHtmlComponent', () => {
  let component: PracticeHtmlComponent;
  let fixture: ComponentFixture<PracticeHtmlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PracticeHtmlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PracticeHtmlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
