import { isPlatformBrowser } from '@angular/common';
// import { CheckPlatFormService } from './check-platForm.service.spec';
import { Inject, inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CheckPlatFormService {

  constructor(@Inject(PLATFORM_ID) private ID:object){}
  

  CheckPlatFormBrowser(){
    if (isPlatformBrowser(this.ID)) {
      return true
      
    }
    return false;
  }
}
