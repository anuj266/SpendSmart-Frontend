import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { SessionService } from '../services/session.service';

export const adminGuard: CanActivateFn = () => {
  const session = inject(SessionService);
  const router = inject(Router);

  if (session.isLoggedIn() && session.isAdmin()) {
    return true;
  }

  // Not admin — redirect to dashboard
  return router.createUrlTree(['/app/dashboard']);
};
