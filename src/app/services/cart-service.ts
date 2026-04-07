import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { Cart } from '../models/cart';
import { CartItem } from '../models/cartItem';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { environment } from '../../environments/environment.development';
import { UtilService } from './util-service';
import { CART_ID } from '../app.constant';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private _cart: Cart;
  private cartSignal: WritableSignal<Cart> = signal(new Cart());
  public cart = this.cartSignal.asReadonly();
  private httpClient = inject(HttpClient);
  private utilService = inject(UtilService);
  httpHeaders: HttpHeaders;

  private calculateCart(): void {
    let price: number = 0;
    for (let i = 0; i < this._cart.items.length; i++) {
      const item = this._cart.items[i];
      this._cart.items[i].total = item.quantity * item.unitPrice;
      price += this._cart.items[i].total; //running total
    }
    this._cart.total = price;
    this._cart.tax = Math.round((price * this._cart.taxRate) / 100);
    this._cart.grandTotal = this._cart.total + this._cart.tax;

    this.saveCart();//update localStorage
    this.cartSignal.set(this._cart); // set updated cart
  }
  private saveCart(): void {//save to LocalStorage
    const data = this.utilService.Encrypt(this._cart);//encrypt the cart data before saving to localStorage
    localStorage.setItem(this._cart.id, data); //GUID => data
  }
  constructor() {
    this._cart = new Cart();
    this.httpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    this.cartSignal.set(this._cart); // set initial cart
  }
  AddToCart(itemId: number, name: string, imageUrl: string, unitPrice: number, quantity: number): void {
    if (quantity !== undefined) {
      let found: boolean = false;
      // item if already exists in cart, then update qty
      for (let i = 0; i < this._cart.items.length; i++) {
        const item: CartItem = this._cart.items[i];
        if (item.itemId == itemId) {
          found = true;
          item.quantity = item.quantity + quantity;
          break;
        }
      }
      // new item, add to cart
      if (!found) {
        const item: CartItem = new CartItem(itemId, name, imageUrl, unitPrice, quantity);
        this._cart.items.push(item);
      }
      this.calculateCart(); // this will emit the updated cart
    }
  }
  DeleteItem(id: number): void {
    for (let i = 0; i < this._cart.items.length; i++) {
      const item = this._cart.items[i];
      if (item.itemId == id) {
        this._cart.items.splice(i, 1);
        this.calculateCart(); // this will emit the updated cart
        break;
      }
    }
  }

  GetCart(): Cart {
    const data = localStorage.getItem(this._cart.id);
    if (data != null) {
      //this.cart = JSON.parse(data);
      this._cart = this.utilService.Decrypt(data);
      this.cartSignal.set(this._cart); // set loaded cart
    }
    return this._cart;
  }
  RemoveCart(): void {
    localStorage.removeItem(this._cart.id);
    localStorage.removeItem(CART_ID);
    this._cart = new Cart();
    this.cartSignal.set(this._cart); // set empty cart
  }
  SaveCartToDB(cart: Cart): Observable<HttpResponse<any>>  {
    this._cart.userId = cart.userId; //ensure userId is set before saving to DB
    this.saveCart(); //save to localStorage first
    return this.httpClient.post<HttpResponse<any>>(environment.apiAddress +'/cart/savecart', JSON.stringify(cart), 
      {headers: this.httpHeaders, observe: 'response' });
  }
}
