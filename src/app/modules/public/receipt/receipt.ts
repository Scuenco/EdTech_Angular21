import { Component, OnInit } from '@angular/core';
import { Receipt as Receipt_model } from '../../../models/receipt';
import { CurrencyPipe } from '@angular/common';
import { RECEIPT_ID } from '../../../app.constant';

@Component({
  selector: 'app-receipt',
  imports: [CurrencyPipe],
  templateUrl: './receipt.html',
  styles: ``,
})
export class Receipt implements OnInit {
  receipt: Receipt_model | undefined;
  ngOnInit(): void {
    const data = localStorage.getItem(RECEIPT_ID);
    if (data != null) {
      this.receipt = JSON.parse(data);
    }
  }
}
