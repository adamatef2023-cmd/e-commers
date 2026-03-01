import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environment/enviroment';
import { AllProuductsResponse, Product } from '../../../shared/models/iBrand';

@Injectable({
  providedIn: 'root',
})
export class BrandService {
  httpClient:HttpClient= inject(HttpClient);


   getAllBrands(page:number=1):Observable<AllProuductsResponse>
      {
       return this.httpClient.get<AllProuductsResponse>(`${environment.baseUrl}/api/v1/brands?page=`+page+'&limit=10')
      }
  
      //  getAllBrands2():Observable<AllProuductsResponse>
      // {
      //  return this.httpClient.get<AllProuductsResponse>(`${environment.baseUrl}/api/v1/brands?page=2`)
      // }

      getSpecificBrand(ProductId:string):Observable<{data:Product}>
          {
            return this.httpClient.get<{data:Product}>(`${environment.baseUrl}/api/v1/brands/${ProductId}`)
          }
}
