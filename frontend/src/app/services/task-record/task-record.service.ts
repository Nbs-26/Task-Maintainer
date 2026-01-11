import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TaskRecord } from '../../interfaces/task-record';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskRecordService {

  constructor(private httpClient: HttpClient) { }

  getTaskRecords(email: string, container_name: string, task_book_name: string): Observable<TaskRecord[]> {

    const params = new HttpParams({
      fromObject: {
        email: email,
        container_name: container_name,
        task_book_name: task_book_name
      }
    });

    return this.httpClient.get<TaskRecord[]>(`${environment.apiUrl}/taskrecords/getTaskRecords`, { params });
  }

  saveTaskRecords(email: string, container_name: string, task_book_name: string,
    taskRecordsList: TaskRecord[]
  ): Observable<{ message: string }> {
    const body = {
      email,
      container_name,
      task_book_name,
      taskRecordsList
    }

    return this.httpClient.post<{ message: string }>(`${environment.apiUrl}/taskrecords/saveTaskRecords`, body);
  }
}