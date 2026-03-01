import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CartService } from '../../services/cart/cart.service';
import { CartData } from '../../../shared/models/iCart';
import { RouterLink } from "@angular/router";
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-cart',
  imports: [RouterLink,TranslatePipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss',
})
export class CartComponent implements OnInit {

  cartData:WritableSignal<CartData> = signal<CartData>({} as CartData)
  cartService:CartService = inject(CartService);


  ngOnInit(): void {
    this.getLoggedUserCrt();

  }

  getLoggedUserCrt(){
 
    this.cartService.getLoggedUserCart().subscribe((res) =>{
      this.cartData.set(res.data)
      console.log(res);
    })
  }



  updateProductCartCount(productId:string , count:number){
    this.cartService.updateProductCartCount(productId , count.toString()).subscribe((res) => {
      this.cartData.set(res.data);
    this.cartService.NuOfCartItems.next(res.numOfCartItems);

      console.log(res)
    })
  }

  removeSpecificProductFromCart(productId:string){
    this.cartService.removeSpecificProductFromCart(productId).subscribe((res) => {
      this.cartData.set(res.data);
    this.cartService.NuOfCartItems.next(res.numOfCartItems);

      console.log(res)
    })
  }

   clearUserCart(){
    this.cartService.clearUserCart().subscribe((res) => {
      // this.cartData.set(res.data);
      this.getLoggedUserCrt()
    this.cartService.NuOfCartItems.next(0);

      console.log(res)
    })
  }
}
