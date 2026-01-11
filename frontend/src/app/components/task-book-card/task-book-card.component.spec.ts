import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskBookCardComponent } from './task-book-card.component';

describe('TaskBookCardComponent', () => {
  let component: TaskBookCardComponent;
  let fixture: ComponentFixture<TaskBookCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskBookCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskBookCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
