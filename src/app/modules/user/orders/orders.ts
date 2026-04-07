import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { Order } from '../../../models/order';
import { OrderService } from '../../../services/order-service';
import { User } from '../../../models/user';
import { AuthService } from '../../../services/auth-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orders',
  imports: [RouterLink],
  templateUrl: './orders.html',
  styles: ``,
})
export class Orders implements OnInit{
  orders: Order[] | any;
  user: User | undefined;
  private ordersService = inject(OrderService);
  private authService = inject(AuthService);
  private cdr = inject(ChangeDetectorRef);

  constructor() {
    this.user = this.authService.currentUser;
  }

  ngOnInit(): void {
    if (this.user != undefined) {
      this.ordersService.GetUserOrders(this.user?.id).subscribe((resp) => {
      if (resp.status == 200 && resp.body) {
        this.orders = resp.body;
        this.cdr.markForCheck();
      }
      });
    }
  }
}
