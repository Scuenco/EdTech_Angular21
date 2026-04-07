import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../../models/user';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',

})
export class Login implements OnInit {
  loginfrm: FormGroup;
  authService = inject(AuthService);
  failed: boolean = false;
  returnUrl: string | undefined;
  cdr = inject(ChangeDetectorRef);
  router = inject(Router);
  route = inject(ActivatedRoute);

  constructor(private fb: FormBuilder) {
    this.loginfrm = this.fb.group({
      username: this.fb.control('', [Validators.required]),
      password: this.fb.control('', [Validators.required])
    });
  }
  ngOnInit(): void {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || undefined;
  }
  validateLogin() {
    if (this.loginfrm.valid) {
      this.authService.ValidateUser(this.loginfrm.value).subscribe(
        (resp) => {
          if (resp.status === 200 && resp.body != null) {
            const user: User = resp.body;
            this.authService.SetAuthUser(user);
            this.failed = false;
            if (this.returnUrl != undefined) {
              this.router.navigateByUrl(this.returnUrl);
            }
            else if(user.roles?.includes('Admin')) {
              this.router.navigate(['/admin']);
            } else if(user.roles?.includes('User')) {
              this.router.navigate(['/user']);
            }
          }
          else {
            this.failed = true;
            this.cdr.detectChanges();
          }
        },
        (error) => {
          console.error(error);
        }
      );
    }}
}
