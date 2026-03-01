import { HttpInterceptorFn } from '@angular/common/http';
import { CheckPlatFormService } from '../../../shared/services/checkPlatForm/check-platForm.service';
import { inject } from '@angular/core';

export const setheaderInterceptor: HttpInterceptorFn = (req, next) => {


  const checkPlatFormService:CheckPlatFormService = inject(CheckPlatFormService);

  if (req.url.includes('wishlist') ||req.url.includes('cart')||req.url.includes('orders')) {
    if (checkPlatFormService.CheckPlatFormBrowser()) {
    req= req.clone({
    headers : req.headers.set('token',localStorage.getItem('userToken') || '')
  })
  }
  }
  

  


  return next(req);
};
