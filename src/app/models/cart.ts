import { environment } from '../../environments/environment';
import { CART_ID } from '../app.constant';
import { CartItem } from './cartItem';

export class Cart {
  id: string;
  items: CartItem[];
  total: number;
  tax: number;
  taxRate: number;
  grandTotal: number;
  userId: number;
  createdDate?: string;

  constructor() {
    this.id = this.getCartId();
    this.userId = 0;
    this.items = [];
    this.total = 0;
    this.tax = 0;
    this.grandTotal = 0;
    this.taxRate = environment.taxRate;
  }

  getCartId(): string {
    const cId = localStorage.getItem(CART_ID);
    if (cId == null) {
      const cartId = crypto.randomUUID(); // Generates a GUID
      localStorage.setItem(CART_ID, cartId);
      return cartId; //handling it for the 1st time
    } else {
      return cId; //handle page reload
    }
  }
}
