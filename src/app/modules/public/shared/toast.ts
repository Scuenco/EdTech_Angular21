import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-toast',
  imports: [],
  templateUrl: './toast.html',
  styles: ``,
})
export class Toast {
  @Input() message: string | any;
}
