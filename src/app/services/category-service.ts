import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  httpHeaders: HttpHeaders;
  httpClient = inject(HttpClient);
  constructor() {
    this.httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  }

  GetAll(): Observable<HttpResponse<Category[]>> {
    return this.httpClient.get<Category[]>(`${environment.apiAddress}/category/getall`, { observe: 'response' });
  }
}
