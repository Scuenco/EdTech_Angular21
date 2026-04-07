import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CourseLesson } from '../models/courseLesson';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CourseLessonService {
  httpHeaders: HttpHeaders;
  httpClient = inject(HttpClient);

  constructor() {
    this.httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  }
  GetAllLessons(): Observable<HttpResponse<CourseLesson[]>> {
    return this.httpClient.get<CourseLesson[]>(`${environment.apiAddress}/CourseLesson/GetAll`, { headers: this.httpHeaders, observe: 'response' });
  }
  GetLesson(id:number): Observable<HttpResponse<CourseLesson>> {
    return this.httpClient.get<CourseLesson>(`${environment.apiAddress}/CourseLesson/Get/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
  GetLessonsByTopic(id:number): Observable<HttpResponse<CourseLesson[]>> {
    return this.httpClient.get<CourseLesson[]>(`${environment.apiAddress}/CourseLesson/GetLessonsByTopic/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
  AddLesson(lesson: CourseLesson): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>(`${environment.apiAddress}/CourseLesson/Add`, JSON.stringify(lesson),
      { headers: this.httpHeaders, observe: 'response' });
  }
  UpdateLesson(lesson: CourseLesson): Observable<HttpResponse<any>> {
    return this.httpClient.put<HttpResponse<any>>(`${environment.apiAddress}/CourseLesson/Update/${lesson.id}`, JSON.stringify(lesson),
      { headers: this.httpHeaders, observe: 'response' });
  }
  DeleteLesson(id:number): Observable<HttpResponse<any>> {
    return this.httpClient.delete<HttpResponse<any>>(`${environment.apiAddress}/CourseLesson/Delete/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
}
