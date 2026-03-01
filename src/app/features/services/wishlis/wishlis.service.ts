import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environment/enviroment';
import { wishlistResponse } from '../../../shared/models/iWishlist';
import { cartResponse } from '../../../shared/models/iCart';
import { CheckPlatFormService } from '../../../shared/services/checkPlatForm/check-platForm.service';

@Injectable({
  providedIn: 'root',
})
export class WishlisService {
  httpClient:HttpClient= inject(HttpClient);
    NuOfCartItems: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  
  // isLClicked  = false;


checkPlatFormService:CheckPlatFormService= inject(CheckPlatFormService)
  
constructor(){
    // this.isLClicked = !this.isLClicked;

  if (this.checkPlatFormService.CheckPlatFormBrowser()) {
    this.getLoggedUserWishlist().subscribe({
    next : res =>{
      
    // this.isLClicked;

    //  this.isLClicked.set(true);
    },
    error: err=>{
      // !this.isLClicked
    }
  })
}
  }

  addProductWishlist(productId:string):Observable<any>
  {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/wishlist` , 
      {
      productId
    }
  )
  }
  
    getLoggedUserWishlist(): Observable<wishlistResponse> 
    {
       return this.httpClient.get<wishlistResponse>(`${environment.baseUrl}/api/v1/wishlist` 
      )
    }

     removeSpecificProductFromWishlist(productId:string ): Observable<any> 
  {
     return this.httpClient.delete(`${environment.baseUrl}/api/v1/wishlist/${productId}`
    )
  }
}
