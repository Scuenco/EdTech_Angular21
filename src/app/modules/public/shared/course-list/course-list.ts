import { Component, inject, OnInit, signal } from '@angular/core';
import { CatalogService } from '../../../../services/catalog-service';
import { Course } from '../../../../models/course';
import * as env from '../../../../../environments/environment';
import { RouterLink } from '@angular/router';
import { CartService } from '../../../../services/cart-service';
import { Toast } from "../toast";
import { CurrencyPipe } from '@angular/common';
declare const $: any;

@Component({
  selector: 'app-course-list',
  imports: [RouterLink, Toast, CurrencyPipe],
  templateUrl: './course-list.html',
  styles: ``,
})
export class CourseList implements OnInit {
  catalogService = inject(CatalogService);
  cartService = inject(CartService);
  courses = signal<Course[]>([]);
  message: string | undefined;
  imageServer: string = '';

  constructor() {
    this.imageServer = env.environment.imageServer;
  }
  ngOnInit(): void {
    this.catalogService.GetCourses().subscribe(
      (resp) => {
        if (resp.status == 200 && resp.body != null) {
          this.courses.set(resp.body);
        }
      },
      (error) => {
        console.error('Error fetching courses:', error);
      },
    );
  }
  AddToCart(id: number, name: string, imageUrl: string, unitPrice: number, quantity: number) {
    this.cartService.AddToCart(id, name, imageUrl, unitPrice, quantity);
    this.message = `<strong>${name}</strong> added to cart successfully!`;
    $('#toastCart').toast('show');
    setTimeout(() => {
      $('#toastCart').toast('hide');
    }, 5000)
  }
}
