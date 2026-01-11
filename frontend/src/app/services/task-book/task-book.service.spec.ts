import { TestBed } from '@angular/core/testing';

import { TaskBookService } from './task-book.service';

describe('TaskBookService', () => {
  let service: TaskBookService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskBookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
