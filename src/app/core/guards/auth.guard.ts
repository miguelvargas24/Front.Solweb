import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router, type CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const platformId = inject(PLATFORM_ID);
  
  // Verificar si estamos en el navegador
  if (!isPlatformBrowser(platformId)) {
    // En el servidor, permitir acceso para evitar errores de SSR
    return true;
  }
  
  // Verificar si existe un usuario en localStorage
  const user = localStorage.getItem('currentUser');
  
  if (user) {
    // Usuario autenticado, permitir acceso
    return true;
  }
  
  // No autenticado, redirigir a login
  router.navigate(['/login']);
  return false;
};
