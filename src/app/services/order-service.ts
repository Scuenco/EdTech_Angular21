import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Order } from '../models/order';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  httpHeaders: HttpHeaders;
  httpClient = inject(HttpClient);
  constructor() {
    this.httpHeaders = new HttpHeaders({'Content-Type': 'application/json'});
  }
  GetUserOrders(userId:number): Observable<HttpResponse<Order[]>> {
    return this.httpClient.get<Order[]>(`${environment.apiAddress}/Order/GetUserOrders/${userId}`, { observe: 'response' });
  }
  GetOrderDetails(orderId:string): Observable<HttpResponse<Order>> {
    return this.httpClient.get<Order>(`${environment.apiAddress}/Order/GetOrderDetails/${orderId}`, { observe: 'response' });
  }
}
