import { Pipe, PipeTransform } from '@angular/core';
import { Product } from '../../models/iprouduct';

@Pipe({
  name: 'searchproduct',
})
export class SearchproductPipe implements PipeTransform {

  transform(productList:Product[] , userSearch:string): Product[] {
    return productList.filter(value=>{
      return value.title.toLowerCase().includes(userSearch.toLowerCase())
    });
  }

}
