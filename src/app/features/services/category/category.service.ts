import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environment/enviroment';
import { Observable } from 'rxjs';
import { AllCatygoryResponse, Product } from '../../../shared/models/iCategory';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpclient:HttpClient=inject(HttpClient);

  getAllCategories():Observable<AllCatygoryResponse>
  {
    return this.httpclient.get<AllCatygoryResponse>(`${environment.baseUrl}/api/v1/categories`);
  }

  getSpecificCategory(ProductId:string):Observable<{data:Product}>
      {
        return this.httpclient.get<{data:Product}>(`${environment.baseUrl}/api/v1/categories/${ProductId}`)
      }
}
