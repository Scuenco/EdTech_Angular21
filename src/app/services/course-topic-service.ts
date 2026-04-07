import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CourseTopic } from '../models/courseTopic';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CourseTopicService {
  httpHeaders: HttpHeaders;
  httpClient = inject(HttpClient);

  constructor() {
    this.httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  }
  GetAllTopics(): Observable<HttpResponse<CourseTopic[]>> {
    return this.httpClient.get<CourseTopic[]>(`${environment.apiAddress}/CourseTopic/GetAll`, { headers: this.httpHeaders, observe: 'response' });
  }
  GetTopic(id:number): Observable<HttpResponse<CourseTopic>> {
    return this.httpClient.get<CourseTopic>(`${environment.apiAddress}/CourseTopic/Get/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
  GetTopicsByCourse(id:number): Observable<HttpResponse<CourseTopic[]>> {
    return this.httpClient.get<CourseTopic[]>(`${environment.apiAddress}/CourseTopic/GetTopicsByCourse/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
  AddTopic(topic: CourseTopic): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>(`${environment.apiAddress}/CourseTopic/Add`, JSON.stringify(topic),
      { headers: this.httpHeaders, observe: 'response' });
  }
  UpdateTopic(topic: CourseTopic): Observable<HttpResponse<any>> {
    return this.httpClient.put<HttpResponse<any>>(`${environment.apiAddress}/CourseTopic/Update/${topic.id}`, JSON.stringify(topic),
      { headers: this.httpHeaders, observe: 'response' });
  }
  DeleteTopic(id:number): Observable<HttpResponse<any>> {
    return this.httpClient.delete<HttpResponse<any>>(`${environment.apiAddress}/CourseTopic/Delete/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
}
