import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { TaskBook } from '../../interfaces/task-book';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TaskBookService {

  constructor(private httpClient: HttpClient) { }

  getTaskBooks(email: string, containerName: string ): Observable<TaskBook[]> {
    const params = new HttpParams({
      fromObject: {
        email: email,
        container_name: containerName
      }
    })
    return this.httpClient.get<TaskBook[]>(`${environment.apiUrl}/taskBooks/getTaskBooks`, { params });
  }

  addTaskBook(email: string, containerName: string, taskBookName: string, description: string): Observable<{ message: string }> {
    const body = {
      email: email,
      container_name: containerName,
      task_book_name: taskBookName,
      description: description
    }
    return this.httpClient.post<{ message: string }>(`${environment.apiUrl}/taskbooks/addTaskBook`, body);
  }
}
