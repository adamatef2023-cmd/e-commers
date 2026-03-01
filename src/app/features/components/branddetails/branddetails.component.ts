import { Component, inject, signal, WritableSignal } from '@angular/core';
import { BrandService } from '../../services/brand/brand.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Product } from '../../../shared/models/iBrand';
import { OnsalePipe } from '../../../shared/pipes/onsale/onsale-pipe';

@Component({
  selector: 'app-branddetails',
  imports: [OnsalePipe],
  templateUrl: './branddetails.component.html',
  styleUrl: './branddetails.component.scss',
})
export class BranddetailsComponent {

  product:WritableSignal<Product>=signal<Product>({} as Product);

  // categoryService:CategoryService = inject(CategoryService);
  
  
  toastr = inject(ToastrService);

  constructor(private brandService:BrandService , private activatedRoute:ActivatedRoute) {}
 ngOnInit(): void {
    
// this.getSpecificProduct()

this.activatedRoute.params.subscribe((data)=>{

  console.log(data['id']);
  this.getSpecificBrand(data['id'])
})
  }

   getSpecificBrand(id:string){
      this.brandService.getSpecificBrand(id).subscribe((res)=>{
        this.product.set(res.data)
        console.log(res)
        
      })
    }

}
