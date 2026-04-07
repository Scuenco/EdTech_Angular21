import { Component } from '@angular/core';
import { Header } from '../header/header';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-user-layout',
  imports: [Header, RouterOutlet],
  templateUrl: './user-layout.html',
})
export class UserLayout {

}
