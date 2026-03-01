import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environment/enviroment';
import { cartResponse } from '../../../shared/models/iCart';
import { CheckPlatFormService } from '../../../shared/services/checkPlatForm/check-platForm.service';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  checkPlatFormService:CheckPlatFormService = inject(CheckPlatFormService)

  NuOfCartItems: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  httpClient:HttpClient= inject(HttpClient);

constructor(){
  if (this.checkPlatFormService.CheckPlatFormBrowser()) {
    this.getLoggedUserCart().subscribe({
    next : res =>{
      this.NuOfCartItems.next(res.numOfCartItems);
    }
  })
}
  }
  

  addProductCart(productId:string):Observable<any>
  {
    return this.httpClient.post(`${environment.baseUrl}/api/v1/cart` , 
      {
      productId
    }
  )
  }

  getLoggedUserCart(): Observable<cartResponse> 
  {
     return this.httpClient.get<cartResponse>(`${environment.baseUrl}/api/v1/cart` 
     
    )
  }


  updateProductCartCount(productId:string , count:string): Observable<cartResponse> 
  {
     return this.httpClient.put<cartResponse>(`${environment.baseUrl}/api/v1/cart/${productId}` ,
      {
       count
      }
    )
  }

  
   removeSpecificProductFromCart(productId:string ): Observable<cartResponse> 
  {
     return this.httpClient.delete<cartResponse>(`${environment.baseUrl}/api/v1/cart/${productId}`
    )
  }


    clearUserCart( ): Observable<any> 
  {
     return this.httpClient.delete(`${environment.baseUrl}/api/v1/cart` 
      
     
    )
  }
}
