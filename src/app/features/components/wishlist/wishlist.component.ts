// import { WishlistData } from './../../../shared/models/iWishlist';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { WishlisService } from '../../services/wishlis/wishlis.service';
import { Daum, wishlistResponse } from '../../../shared/models/iWishlist';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-wishlist',
  imports: [TranslatePipe],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss',
})
export class WishlistComponent implements OnInit {

  wishlistData:WritableSignal<Daum[]> = signal<Daum[]>({} as Daum[]);
 
  wishlisService:WishlisService = inject(WishlisService);


   ngOnInit(): void {
   
     this.getLoggedUserWishlist();

  }


  getLoggedUserWishlist(){
      this.wishlisService.getLoggedUserWishlist().subscribe( res =>{
        this.wishlistData.set(res.data)
        
      // this.isLClicked
      console.log(this.wishlistData());
    })
  }


  removeSpecificProductFromWishlist(productId:string){
    this.wishlisService.removeSpecificProductFromWishlist(productId).subscribe( res => {
      this.wishlistData.set(res.data);
      this.getLoggedUserWishlist();
    this.wishlisService.NuOfCartItems.next(res.numOfCartItems);

    // this.cartService.NuOfCartItems.next(res.numOfCartItems);
    // this.isLClicked.set(false);

    // this.isLClicked=false
      console.log(res)
    })
  }
  
}
