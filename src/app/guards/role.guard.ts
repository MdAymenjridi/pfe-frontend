import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const roleGuard: CanActivateFn = (route) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const allowedRoles = route.data?.['roles'] as string[] | undefined;
  const currentUser = authService.getUser();

  if (!currentUser) {
    return router.createUrlTree(['/login']);
  }

  if (!allowedRoles || allowedRoles.length === 0) {
    return true;
  }

  if (allowedRoles.includes(currentUser.role)) {
    return true;
  }

  if (currentUser.role === 'EXECUTIVE_MANAGER') {
    return router.createUrlTree(['/reports']);
  }

  return router.createUrlTree(['/']);
};