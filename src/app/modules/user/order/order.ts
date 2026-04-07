import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { OrderService } from '../../../services/order-service';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-order',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './order.html',
  styles: ``,
})
export class Order implements OnInit {
  order: Order | any;
  private  route = inject(ActivatedRoute);
  private orderService = inject(OrderService);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id != undefined) {
        this.orderService.GetOrderDetails(id).subscribe((resp) => {
          if (resp.status == 200 && resp.body) {
            this.order = resp.body;
            this.cdr.markForCheck();
          }
        });
      }
    });
  }
}
