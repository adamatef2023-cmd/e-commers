import { log } from 'node:console';
import { ActivatedRoute, Data } from '@angular/router';
// import { Product, Root, Root2, CartItem } from './../../../shared/models/iOrderData';
import { Component, computed, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { OrderService } from '../../services/order/order.service';
import { CartItem, Product, Root2, User } from '../../../shared/models/iOrderData';
import { stringify } from 'querystring';
import { AuthService } from '../../../core/services/auth/auth.service';


@Component({
  selector: 'app-allorders',
  imports: [],
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.scss',
})
export class AllordersComponent implements OnInit {

  // userId = computed(()=>
  //   (this.auth.userData() as any)?.id
  // );
  auth:AuthService = inject(AuthService)

    orderList:WritableSignal<Root2[]>=signal<Root2[]>({}as Root2[]);
    idUser:WritableSignal<any>=signal<any>({});
  
  orderService:OrderService = inject(OrderService);

  // idUser :signal(WritableSignal);
  ngOnInit(): void {
    this.getUserOrder();
    // // console.log(this.userId);
    // this.idUser.set(this.auth.userData());
    // console.log(this.idUser);
    

  }



  getUserOrder(){
this.orderService.getUserOrders('697a634ba4506295b546ded8').subscribe( res =>{
      this.orderList.set(res);
console.log(this.orderList());
    })
  }

   

}
