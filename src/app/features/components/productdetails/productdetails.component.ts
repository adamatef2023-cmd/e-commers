import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { Product } from '../../../shared/models/iprouduct';
import { ActivatedRoute } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { OnsalePipe } from '../../../shared/pipes/onsale/onsale-pipe';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart/cart.service';
import { CategoryService } from '../../services/category/category.service';

@Component({
  selector: 'app-productdetails',
  imports: [CurrencyPipe, OnsalePipe],
  templateUrl: './productdetails.component.html',
  styleUrl: './productdetails.component.scss',
})
export class ProductdetailsComponent implements OnInit {

  product:WritableSignal<Product>=signal<Product>({} as Product);
  cartService:CartService = inject(CartService);
  toastr = inject(ToastrService);

  constructor(private prouductService:ProuductService , private activatedRoute:ActivatedRoute) {}
  ngOnInit(): void {
    
// this.getSpecificProduct()

this.activatedRoute.params.subscribe((data)=>{

  console.log(data['id']);
  this.getSpecificProduct(data['id'])
})
  }

   getSpecificProduct(id:string){
      this.prouductService.getSpecificProduct(id).subscribe((res)=>{
        this.product.set(res.data)
        console.log(this.product())
        
      })
    }



    addProductToCart(productId:string){
  this.cartService.addProductCart(productId).subscribe( (res) => {
    this.toastr.success(res.message, 'sucsses',{
      progressBar:true,
      extendedTimeOut:500,
      easeTime:300
    })
    this.cartService.NuOfCartItems.next(res.numOfCartItems);
    
    console.log(res.message);
  })
}

}



