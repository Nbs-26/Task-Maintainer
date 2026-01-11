import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskContainerBodyComponent } from './task-container-body.component';

describe('TaskContainerBodyComponent', () => {
  let component: TaskContainerBodyComponent;
  let fixture: ComponentFixture<TaskContainerBodyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskContainerBodyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskContainerBodyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
