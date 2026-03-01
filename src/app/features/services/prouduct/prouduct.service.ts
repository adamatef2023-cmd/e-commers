import { Product } from './../../../shared/models/iprouduct';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environment/enviroment';
import { Observable } from 'rxjs';
import {  AllProuductsResponse } from '../../../shared/models/iprouduct';
import { CheckPlatFormService } from '../../../shared/services/checkPlatForm/check-platForm.service';
import { WishlisService } from '../wishlis/wishlis.service';

@Injectable({
  providedIn: 'root',
})
export class ProuductService {
  httpClient:HttpClient= inject(HttpClient);

   isLClicked : WritableSignal <boolean>=signal<boolean>(false);

checkPlatFormService:CheckPlatFormService= inject(CheckPlatFormService)
wishlisService:WishlisService= inject(WishlisService)
  
constructor(){
  if (this.checkPlatFormService.CheckPlatFormBrowser()) {
    if (localStorage.getItem('data')!=null) {
       this.wishlisService.getLoggedUserWishlist().subscribe({
    next : res =>{
     this.isLClicked.set(true);
    }
  })
    }
   
}
  }

  // constructor(private httpClient:HttpClient){}


    getAllProuduct(page:number=1):Observable<AllProuductsResponse>
    {
     return this.httpClient.get<AllProuductsResponse>(`${environment.baseUrl}/api/v1/products?page=`+page+'&limit=10')
    }
  
//  getAllProuduct2():Observable<AllProuductsResponse>
//     {
//      return this.httpClient.get<AllProuductsResponse>(`${environment.baseUrl}/api/v1/products?page=2`)
//     }
  
    getSpecificProduct(ProductId:string):Observable<{data:Product}>
    {
      return this.httpClient.get<{data:Product}>(`${environment.baseUrl}/api/v1/products/${ProductId}`)
    }
  
}
