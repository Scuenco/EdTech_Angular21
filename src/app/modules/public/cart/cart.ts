import { Component, inject, OnInit } from '@angular/core';
import { CartService } from '../../../services/cart-service';
import { Cart as CartModel } from '../../../models/cart';
import { environment } from '../../../../environments/environment.development';
import { CurrencyPipe } from '@angular/common';
import { User } from '../../../models/user';
import { AuthService } from '../../../services/auth-service';
import { Router, RouterLink } from "@angular/router";

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styles: ``,
})
export class Cart implements OnInit {
  cart: CartModel | any;
  user: User | undefined;
  cartService = inject(CartService);
  authService = inject(AuthService);
  router = inject(Router);
  imageServer: string ='';

  constructor() {
    this.imageServer = environment.imageServer;
    }

  ngOnInit(): void {
    this.cart = this.cartService.GetCart();
    this.user = this.authService.currentUser;
  }
  DeleteItem(id: number) {
    if(confirm('Are you sure you want to delete this item?')) {
      this.cartService.DeleteItem(id);
    }
    this.cart = this.cartService.GetCart();
  }
  //save cart detail to serverside and navigate to payment page
  checkOut() {
    if(this.user != undefined) {
      this.cart.userId = this.user.id;
      this.cartService.SaveCartToDB(this.cart).subscribe( resp => {
        if(resp.status === 200) {
          this.router.navigate(['/payment']);
        }
      });
    } else {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/cart' } });
    }
  }
}
