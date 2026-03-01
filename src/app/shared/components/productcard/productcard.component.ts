import { CheckPlatFormService } from './../../services/checkPlatForm/check-platForm.service';
import { WishlistComponent } from './../../../features/components/wishlist/wishlist.component';
import { WishlisService } from './../../../features/services/wishlis/wishlis.service';
import { Product } from './../../models/iprouduct';
import { Component, inject, input, OnInit, signal, WritableSignal } from '@angular/core';
import { Data, RouterLink } from "@angular/router";
import { CartService } from '../../../features/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule, NgClass } from "@angular/common";
import { AuthService } from '../../../core/services/auth/auth.service';
import { ProuductService } from '../../../features/services/prouduct/prouduct.service';
// import { CheckPlatFormService } from '../../services/checkPlatForm/check-platForm.service';
// import { WishlistComponent } from '../../../features/components/wishlist/wishlist.component';
// import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-productcard',
  imports: [RouterLink,CommonModule],
  templateUrl: './productcard.component.html',
  styleUrl: './productcard.component.scss',
})
export class ProductcardComponent implements OnInit {
  checkPlatFormService:CheckPlatFormService = inject(CheckPlatFormService);

  wishlistIds = signal<Set<string>>(new Set<string>());

  // mySet = new Set();
  
[x: string]: any;
  Product=input<Product>({} as Product)
item: any;

 cartService:CartService = inject(CartService);
 wishlisService:WishlisService = inject(WishlisService);
  toastr = inject(ToastrService);



ngOnInit(): void {

  if (this.checkPlatFormService.CheckPlatFormBrowser()) {
      this.wishlisService.getLoggedUserWishlist().subscribe(
     res => {
    const ids =  new Set<string>( res.data.map((p:any)=>p.id));
   
    // console.log(ids);

    // const mySet = new Set<string>(ids);
    // console.log(mySet);
    this.wishlistIds.set(ids)
  
  })
  }
 
}


toggleWishlist(productId:string){

  if (this.isInWishlist(productId)) {
    this.removeProductFromWishlist(productId)
  }else{
    this.addProductToWishlist(productId)
  }
}

isInWishlist(productId:string):boolean{
 return this.wishlistIds().has(productId)
}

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
   

  this.wishlisService.addProductWishlist(productId).subscribe({
     next:res => {
    this.toastr.success(res.message, 'sucsses',{
      progressBar:true,
      extendedTimeOut:500,
      easeTime:300
    })
    this.wishlistIds.set(new Set<string>(res.data))
    console.log(res);}
  })
}
 
removeProductFromWishlist(productId:string){
   

  this.wishlisService.removeSpecificProductFromWishlist(productId).subscribe(
    res => {
    // this.toastr.success(res.status, '',{
    //   progressBar:true,
    //   extendedTimeOut:500,
    //   easeTime:300
    // })
    this.wishlistIds.set(new Set<string>(res.data));

    console.log(res);}
    
  )
}



}
function effect(arg0: () => void) {
  throw new Error('Function not implemented.');
}

