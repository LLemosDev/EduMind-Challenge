import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MicroLesson } from './micro-lesson';

describe('MicroLesson', () => {
  let component: MicroLesson;
  let fixture: ComponentFixture<MicroLesson>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MicroLesson],
    }).compileComponents();

    fixture = TestBed.createComponent(MicroLesson);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
