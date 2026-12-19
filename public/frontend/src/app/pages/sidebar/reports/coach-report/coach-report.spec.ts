import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoachReport } from './coach-report';

describe('CoachReport', () => {
  let component: CoachReport;
  let fixture: ComponentFixture<CoachReport>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoachReport]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CoachReport);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
