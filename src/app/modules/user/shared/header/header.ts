import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../services/auth-service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
})
export class Header {
  public authService = inject(AuthService);
  router = inject(Router);

  logout() {
    this.authService.RemoveAuthUser();
    this.router.navigate(['/login']);
  }
}
