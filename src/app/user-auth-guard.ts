import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from './services/auth-service';

export const userAuthGuard: CanMatchFn = () => {
  const router = inject(Router);
  const authService = inject(AuthService);

  // Check if user is authenticated
  if (!authService.currentUser) {
    router.navigate(['/login']);
    return false;  // Deny access
  }

  // Check if user has 'User' role
  if (authService.currentUser.roles?.includes('User')) {
    return true;  // Allow access
  }

  // User is authenticated but doesn't have required role
  router.navigate(['/unauthorized']);
  return false;  // Deny access
};
