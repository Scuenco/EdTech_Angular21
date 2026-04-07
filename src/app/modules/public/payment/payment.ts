import { ChangeDetectorRef, Component, inject, NgZone, OnInit } from '@angular/core';
import { Cart } from '../cart/cart';
import { CartService } from '../../../services/cart-service';
import { User } from '../../../models/user';
import { AuthService } from '../../../services/auth-service';
import { CurrencyPipe } from '@angular/common';
import { PaymentService } from '../../../services/payment-service';
import { RazorPayOrder } from '../../../models/razorPayOrder';
import { environment } from '../../../../environments/environment';
import { Payment as Payment_model } from '../../../models/payment';
import { Router } from '@angular/router';
import { RECEIPT_ID } from '../../../app.constant';
declare const Razorpay: any;

@Component({
  selector: 'app-payment',
  imports: [CurrencyPipe],
  templateUrl: './payment.html',
  styles: ``,
})
export class Payment implements OnInit {
  cart: Cart| any;
  user: User | any;
  
  RAZORPAY_OPTIONS = {
    "key": "", // Enter the Key ID generated from the Dashboard
    "amount": "",  
    "currency": "",
    "name": "", 
    "description": "",
    "image": "https://www.dotnettricks.com/images/d-icon.png",
    "order_id": "", 
    "handler":  (res: any) => {
      console.log(res);
    },
    "prefill": {
        "name": "", 
        "email": "",
        "contact": "" 
    },
    "notes": {
        "address": "NA"
    },
    "theme": {
        "color": "#3399cc"
    }
  }
  cartService = inject(CartService);
  imageUrl: string = '';
  private authService = inject(AuthService);
  private paymentService = inject(PaymentService);
  private router = inject(Router);
  private zone = inject(NgZone);
  private cdr = inject(ChangeDetectorRef);

  constructor(){
    this.cart = this.cartService.GetCart();//get cart detail
    this.user = this.authService.currentUser;//get logged user detail
    this.imageUrl = environment.imageServer;
  }
  ngOnInit(): void {
    // Create a script tag for Razorpay checkout
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    const order = new RazorPayOrder(this.cart.grandTotal, 'INR', 'NA');
    this.paymentService.CreateOrder(order).subscribe({
      next: (resp) => {
        if (resp.status === 200) {
          this.RAZORPAY_OPTIONS.order_id = resp.body.orderId;
          console.log('Order created successfully:', resp.body);
        }
      },
      error: (error) => {
        console.error('Order creation failed:', error);
      }
    });
  }
  PayWithRazorPay() {
    // Razorpay payment integration logic here
    if (this.user != undefined) {
      this.RAZORPAY_OPTIONS.name = this.user.name;
      this.RAZORPAY_OPTIONS.key = environment.razorPay.key;
      this.RAZORPAY_OPTIONS.amount = (this.cart.grandTotal * 100).toString(); // Razorpay expects amount in paise for INR
      this.RAZORPAY_OPTIONS.currency = 'INR';
      let items = '';
      for (let i = 0; i < this.cart.items.length; i++) {
        items += this.cart.items[i].name + ', ';
      }
      this.RAZORPAY_OPTIONS.description = `Payment for: ${items.trim()}`;
      this.RAZORPAY_OPTIONS.prefill.name = this.user.name;
      this.RAZORPAY_OPTIONS.prefill.email = this.user.email;
      this.RAZORPAY_OPTIONS.prefill.contact = this.user.phone || '';
      this.RAZORPAY_OPTIONS.handler = this.razorPaySuccessHandler.bind(this);

      // Check if order_id exists before opening Razorpay
      if (!this.RAZORPAY_OPTIONS.order_id) {
        console.error('Order ID not available. Cannot proceed with payment.');
        alert('Order creation failed. Please try again.');
        return;
      }

      const razorpay = new Razorpay(this.RAZORPAY_OPTIONS);//Razorpay will come from checkout.js script
      razorpay.open();
    }
  }
  razorPaySuccessHandler(res: any) {
    // Handle successful payment here
    const payment = new Payment_model();
    payment.cartId = this.cart.id;
    payment.items = this.cart.items;
    payment.total = this.cart.total;
    payment.tax = this.cart.tax;
    payment.grandTotal = this.cart.grandTotal;
  
    payment.signature = res.razorpay_signature;
    payment.paymentId = res.razorpay_payment_id;
    payment.orderId = res.razorpay_order_id;

    payment.currency = 'INR';
    payment.email = this.user.email;
    payment.userId = this.user.id;
    this.cartService.RemoveCart(); // Clear the cart after successful payment
    console.log('Payment successful:', payment);
    //this.cdr.detectChanges();
    this.paymentService.SavePaymentDetails(payment).subscribe(resp => {
      if (resp.status === 200) {
        this.zone.run(() => {
          localStorage.setItem(RECEIPT_ID, JSON.stringify(resp.body));
          this.router.navigate(['/receipt']);
        });
      }
    });
  }
}
