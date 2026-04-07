import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Course } from '../models/course';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  httpHeaders: HttpHeaders;
  httpClient = inject(HttpClient);
  constructor() {
    this.httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  }

  GetAll(): Observable<HttpResponse<Course[]>> {
    return this.httpClient.get<Course[]>(`${environment.apiAddress}/Course/GetAll`, { observe: 'response' });
  }
  Get(id:number): Observable<HttpResponse<Course>> {
    return this.httpClient.get<Course>(`${environment.apiAddress}/Course/Get/${id}`, { observe: 'response' });
  }
  GetSubscribedCourses(id:number): Observable<HttpResponse<Course[]>> {
    return this.httpClient.get<Course[]>(`${environment.apiAddress}/Course/GetSubscribedCourses/${id}`, { headers: this.httpHeaders, observe: 'response' });
  }
  Add(model: Course): Observable<HttpResponse<any>> {
    return this.httpClient.post<HttpResponse<any>>(`${environment.apiAddress}/Course/Add`, JSON.stringify(model),
      { headers: this.httpHeaders, observe: 'response' });
  }
  Update(model: Course): Observable<HttpResponse<any>> {
    return this.httpClient.put<HttpResponse<any>>(`${environment.apiAddress}/Course/Update/${model.id}`, JSON.stringify(model),
      { headers: this.httpHeaders, observe: 'response' });
  }
  Delete(id:number): Observable<HttpResponse<any>> {
    return this.httpClient.delete<HttpResponse<any>>(`${environment.apiAddress}/Course/Delete/${id}`, { observe: 'response' });
  }
}
