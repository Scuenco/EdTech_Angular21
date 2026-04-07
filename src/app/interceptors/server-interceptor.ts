import { HttpInterceptorFn } from '@angular/common/http';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const serverInterceptor: HttpInterceptorFn = (req, next) => {
  let authService = inject(AuthService);

  // Don't set Content-Type for FormData (file uploads)
  // The browser will automatically set it to multipart/form-data
  if (!(req.body instanceof FormData)) {
    req = req.clone({
      setHeaders: {'Content-Type': 'application/json'}
    });
  }

  if (authService.currentUser) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authService.currentUser.token}`,
      },
    });
  }
  return next(req);
};
