import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signup',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './signup.html',
})
export class Signup {
  userForm: FormGroup;
  fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      role: ['User']
    });
  }
  userSignUp() {
    if (this.userForm.valid) {
      if (this.userForm.get('role')?.value === 'Admin') {
        this.authService.CreateAdmin(this.userForm.value).subscribe(resp => {
          if (resp.status === 201) {
            this.router.navigate(['/login']);
          }
        });
      } else {
        this.authService.CreateUser(this.userForm.value).subscribe(resp => {
          if (resp.status === 201) {
            this.router.navigate(['/login']);
          }
        });
      }
    }
  }
}