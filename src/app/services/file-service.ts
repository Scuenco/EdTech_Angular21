import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FileService {
  httpClient = inject(HttpClient);

  UploadFile(file: FormData): Observable<HttpResponse<any>> {
    return this.httpClient.post<any>(`${environment.apiAddress}/file/upload`, file,
      { observe: 'response' });
  }
}
