import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Login } from '../models/login';
import { User } from '../models/user';
import { environment } from '../../environments/environment';
import { UserSignup } from '../models/usersignup';
import { UtilService } from './util-service';
import { AUTH_ID } from '../app.constant';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  httpClient = inject(HttpClient);
  utilService = inject(UtilService);
  currentUser: User | undefined;

  constructor() {
    this.LoadAuthUser();//load user from local storage if exists
  }

  ValidateUser(login: Login): Observable<HttpResponse<User>> {
    return this.httpClient.post<User>(
      `${environment.apiAddress}/Auth/ValidateUser`, login,
      { observe: 'response' });
  }

  CreateUser(model: UserSignup): Observable<HttpResponse<User>> {
    return this.httpClient.post<User>(
      `${environment.apiAddress}/Auth/CreateUser`, model,
      { observe: 'response' });
  }
  CreateAdmin(model: UserSignup): Observable<HttpResponse<User>> {
    return this.httpClient.post<User>(
      `${environment.apiAddress}/Auth/CreateAdminUser`, model,
      { observe: 'response' });
  }

  SetAuthUser(user: User) {
    this.currentUser = user;
    const encdata = this.utilService.Encrypt(user);
    localStorage.setItem(AUTH_ID, encdata);
    //localStorage.setItem(AUTH_ID, JSON.stringify(user));
    this.LoadAuthUser();
  }

  private LoadAuthUser() {
    const encdata = localStorage.getItem(AUTH_ID);
    if (encdata != null && encdata !== 'undefined') {
      const decdata = this.utilService.Decrypt(encdata || '');
      this.currentUser = decdata;
    }
    else {
      this.currentUser = undefined;
    }
  }

  RemoveAuthUser(): void {
    const data = localStorage.getItem(AUTH_ID);
    if (data !== null && data !== 'undefined') {
      localStorage.removeItem(AUTH_ID);
    }
    this.currentUser = undefined;
  }
}
