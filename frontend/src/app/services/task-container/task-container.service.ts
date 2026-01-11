import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { TaskContainer } from '../../interfaces/task-container';

@Injectable({
  providedIn: 'root'
})
export class TaskContainerService {

  constructor(private httpClient: HttpClient) { }

  getTaskContainers(userEmail: string): Observable<TaskContainer[]> {
    const params = new HttpParams({ fromObject: { email: userEmail } });
    return this.httpClient.get<TaskContainer[]>(`${environment.apiUrl}/containers/getTaskContainers`, { params });
  }

  addTaskContainer(userEmail: string, containerName: string): Observable<{ message: string }> {
    const body = {
      email: userEmail,
      container_name: containerName
    }
    return this.httpClient.post<{ message: string }>(`${environment.apiUrl}/containers/addTaskContainer`, body);
  }
}