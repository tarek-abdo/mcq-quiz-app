import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewExams } from './new-exams';

describe('NewExams', () => {
  let component: NewExams;
  let fixture: ComponentFixture<NewExams>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewExams]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NewExams);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
