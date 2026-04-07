import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Course } from '../models/course';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  http = inject(HttpClient)

  GetCourses(): Observable<HttpResponse<Course[]>> {
    return this.http.get<Course[]>(`${environment.apiAddress}/Catalog/GetAll`, {observe: 'response'})
  }

  GetCourseWithLessons(url: string): Observable<HttpResponse<Course>> {
    return this.http.get<Course>(`${environment.apiAddress}/Catalog/GetCourseWithLessons/${url}`, {observe: 'response'})
  }
}
