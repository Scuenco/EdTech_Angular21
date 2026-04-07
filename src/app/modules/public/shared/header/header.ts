import { Component, inject, OnInit, OnDestroy, effect } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../../services/auth-service';
import { User } from '../../../../models/user';
import { Cart } from '../../../../models/cart';
import { CartService } from '../../../../services/cart-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
})
export class Header  {
  user: User | undefined;
  cart: Cart | undefined;
  public authService = inject(AuthService);
  private cartService = inject(CartService);
  private router = inject(Router);

  constructor() {
    this.user = this.authService.currentUser;
    effect(() => {
      this.cart = this.cartService.cart(); // reactive update
    });
  }

  logout() {
    this.authService.RemoveAuthUser();
    this.user = undefined;
    this.router.navigate(['/login']);
  }
}
