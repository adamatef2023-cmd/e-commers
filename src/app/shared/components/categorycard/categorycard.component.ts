import { Component, inject, input } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../features/services/cart/cart.service';
import { ProuductService } from '../../../features/services/prouduct/prouduct.service';
import { WishlisService } from '../../../features/services/wishlis/wishlis.service';
import { Product } from '../../models/iCategory';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categorycard',
  imports: [RouterLink],
  templateUrl: './categorycard.component.html',
  styleUrl: './categorycard.component.scss',
})
export class CategorycardComponent {

  
    prouductService:ProuductService= inject(ProuductService);
  
[x: string]: any;
  Product=input<Product>({} as Product);
  // data=input<Data>([] as Data)
item: any;

  // isLClicked :boolean = false;




 cartService:CartService = inject(CartService);
 wishlisService:WishlisService = inject(WishlisService);
  toastr = inject(ToastrService);

 addProductToCart(productId:string){
  this.cartService.addProductCart(productId).subscribe( (res) => {
    this.toastr.success(res.message, 'sucsses',{
      progressBar:true,
      extendedTimeOut:500,
      easeTime:300
    })
    this.cartService.NuOfCartItems.next(res.numOfCartItems);
    console.log(res);
  })
}

 addProductToWishlist(productId:string){
    // this.isLClicked.set(true);

  this.wishlisService.addProductWishlist(productId).subscribe({
     next:res => {
    this.toastr.success(res.message, 'sucsses',{
      progressBar:true,
      extendedTimeOut:500,
      easeTime:300
    })
    this.prouductService.isLClicked.set(true);
    // this.isLClicked =true
    console.log(res);},
    error :err => {
    this.prouductService.isLClicked.set(false);
// this.isLClicked=false

    }
  })
}


}
