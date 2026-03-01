import { OrderService } from './../../services/order/order.service';
import { User } from './../../../shared/models/iOrderData';
import { CartService } from './../../services/cart/cart.service';
import { log } from 'node:console';
import { Component, inject, WritableSignal, PLATFORM_ID, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { OrderService } from '../../services/order/order.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartItem } from '../../../shared/models/iOrderData';
import { AuthService } from '../../../core/services/auth/auth.service';
import { JwtPayload } from 'jwt-decode';

@Component({
  selector: 'app-shappingadress',
  imports: [ReactiveFormsModule],
  templateUrl: './shappingadress.component.html',
  styleUrl: './shappingadress.component.scss',
})
export class ShappingadressComponent implements OnInit {
  auth:AuthService = inject(AuthService);
  // userData :WritableSignal<null|JwtPayload>=signal<null|JwtPayload>(null);
    // orderList:WritableSignal<CartItem[]>=signal<CartItem[]>({} as CartItem);

  orderService:OrderService = inject(OrderService);
  activatedRoute:ActivatedRoute = inject(ActivatedRoute);
  router:Router = inject(Router);
  cartService:CartService = inject(CartService);

  // constructor(private orderService:OrderService){}

  ngOnInit(): void {
    // this.getUserOrder();
  }

shippingAddresForm:FormGroup = new FormGroup({
  details: new FormControl(null,[Validators.required,Validators.minLength(2) ,Validators.maxLength(20)]),
  phone: new FormControl(null,[Validators.required ,Validators.pattern(/^01[0125][0-9]{8}$/)]),
  city: new FormControl(null,[Validators.required,Validators.minLength(2) ,Validators.maxLength(10)]),
})

submitCash(){

  if (this.shippingAddresForm.valid) {


    this.activatedRoute.params.subscribe({
      next:data => {

       

        this.orderService.createCashOrder(data['id'],this.shippingAddresForm.value).subscribe({
      next:res => {

    this.cartService.NuOfCartItems.next(0);
        this.router.navigate(['allorders']);

      }
    })
      }
    })
    
    
  }
  console.log(this.shippingAddresForm.value);
  
}
submitOnline(){

  if (this.shippingAddresForm.valid) {


    this.activatedRoute.params.subscribe({
      next:data => {


        this.orderService.checkOut(data['id'],this.shippingAddresForm.value).subscribe({
      next:res => {

    // this.cartService.NuOfCartItems.next(0);
        // this.router.navigate(['allorders']);
        window.open(res.session.url, '_self')

      }
    })
      }
    })
    
    
  }
  console.log(this.shippingAddresForm.value);
  
}

//   getUserOrder(){
 
// this.orderService.getUserOrders('697a634ba4506295b546ded8').subscribe( (res)=>{
//       // this.orderList.set(res.cartItems);
// console.log(res);

//     })
//   }


}
function signal<T>(arg0: boolean): WritableSignal<boolean> {
  throw new Error('Function not implemented.');
}

