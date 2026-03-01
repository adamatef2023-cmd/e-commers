import { CategoryService } from './../../services/category/category.service';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Product } from '../../../shared/models/iCategory';
// import { CategoryService } from '../../services/category/category.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../services/cart/cart.service';
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { CurrencyPipe } from '@angular/common';
import { OnsalePipe } from '../../../shared/pipes/onsale/onsale-pipe';

@Component({
  selector: 'app-categorydetails',
  imports: [ OnsalePipe],
  templateUrl: './categorydetails.component.html',
  styleUrl: './categorydetails.component.scss',
})
export class CategorydetailsComponent implements OnInit{

  product:WritableSignal<Product>=signal<Product>({} as Product);

  // categoryService:CategoryService = inject(CategoryService);
  
  cartService:CartService = inject(CartService);
  toastr = inject(ToastrService);

  constructor(private categoryService:CategoryService , private activatedRoute:ActivatedRoute) {}
 ngOnInit(): void {
    
// this.getSpecificProduct()

this.activatedRoute.params.subscribe((data)=>{

  console.log(data['id']);
  this.getSpecificCategory(data['id'])
})
  }

   getSpecificCategory(id:string){
      this.categoryService.getSpecificCategory(id).subscribe((res)=>{
        this.product.set(res.data)
        console.log(res)
        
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
