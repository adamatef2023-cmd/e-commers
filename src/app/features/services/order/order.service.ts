// import { Root } from './../../../shared/models/iOrderData';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { environment } from '../../../../environment/enviroment';
import { shappingAddressData } from '../../../shared/models/data';
import { BehaviorSubject, Observable } from 'rxjs';
import { CartItem, Product, Root, Root2 } from '../../../shared/models/iOrderData';
import { CheckPlatFormService } from '../../../shared/services/checkPlatForm/check-platForm.service';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
    // NuOfCartItems: BehaviorSubject<number> = new BehaviorSubject<number>(0);
  

  httpClient:HttpClient = inject(HttpClient);
  checkPlatFormService: any;

  
  getLoggedUserCart() {
    throw new Error('Method not implemented.');
  }

  createCashOrder(cartId:string, data : shappingAddressData):Observable<any>
  {
   return this.httpClient.post(`${environment.baseUrl}/api/v1/orders/${cartId}`,
      {
        shappingAddress: data
      }
    )
  }
  checkOut(cartId:string, data : shappingAddressData):Observable<any>
  {
   return this.httpClient.post(`${environment.baseUrl}/api/v1/orders/checkout-session/${cartId}?url=${environment.domain}`,
      {
        shappingAddress: data
      }
    )
  }


 getUserOrders(userId: string): Observable<Root2[]> 
  {
     return this.httpClient.get<Root2[]>(`${environment.baseUrl}/api/v1/orders/user/${userId}` 
      
    )
  }

  
}