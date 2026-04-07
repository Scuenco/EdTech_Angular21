import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CatalogService } from '../../../services/catalog-service';
import { ActivatedRoute, Router } from '@angular/router';
import { SafePipe } from '../../../safe-pipe';
import { CurrencyPipe } from '@angular/common';
import { environment } from '../../../../environments/environment';
import { Toast } from '../shared/toast';
import { CartService } from '../../../services/cart-service';
declare const $: any;

@Component({
  selector: 'app-course',
  imports: [SafePipe, CurrencyPipe, Toast],
  templateUrl: './course.html',
  styles: ``,
})
export class Course implements OnInit {
  course: Course | any;
  name: string | undefined;
  message: string | undefined;
  imageServer: string = environment.imageServer;

  catalogService = inject(CatalogService);
  cartService = inject(CartService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.name = params['name'];
      if (this.name != undefined) {
        this.catalogService.GetCourseWithLessons(this.name).subscribe((resp) => {
          if (resp.status == 200 && resp.body != null) {
            this.course = resp.body;
            this.cdr.detectChanges();
          }
        });
      }
    });
  }
  AddToCart(id: number, name: string, imageUrl: string, unitPrice: number, quantity: number) {
    this.cartService.AddToCart(id, name, imageUrl, unitPrice, quantity);
    this.message = `<strong>${name}</strong> added to cart successfully!`;
    $('#toastCart').toast('show');
    setTimeout(() => {
      $('#toastCart').toast('hide');
    }, 4000);
  }
  BuyNow(id: number, name: string, imageUrl: string, unitPrice: number, quantity: number) {
    this.cartService.AddToCart(id, name, imageUrl, unitPrice, quantity);
    this.router.navigate(['cart']);
  }
}
