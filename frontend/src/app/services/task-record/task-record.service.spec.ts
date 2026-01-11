import { TestBed } from '@angular/core/testing';

import { TaskRecordService } from './task-record.service';

describe('TaskRecordService', () => {
  let service: TaskRecordService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskRecordService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
