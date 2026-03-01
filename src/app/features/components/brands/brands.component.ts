import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Product } from '../../../shared/models/iBrand';
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { BrandService } from '../../services/brand/brand.service';
import { SearchproductPipe } from '../../../shared/pipes/searchproduct/searchproduct-pipe';
import { TranslatePipe } from '@ngx-translate/core';
import { ɵInternalFormsSharedModule, FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ProductcardComponent } from '../../../shared/components/productcard/productcard.component';
import { BrandcardComponent } from "../../../shared/components/brandcard/brandcard.component";
import {NgxPaginationModule} from 'ngx-pagination';

@Component({
  selector: 'app-brands',
  imports: [ ɵInternalFormsSharedModule, NgxPaginationModule,  FormsModule,BrandcardComponent],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss',
})
export class BrandsComponent implements OnInit {


    page: number = 1;
    totalNumber:WritableSignal<number>=signal<number>(0);
  
    userSearch:string='';
    proudctList:WritableSignal<Product[]>=signal<Product[]>([]);
  
    brandService:BrandService= inject(BrandService);
  
    ngOnInit(): void{
      this.getAllProuducts(this.page)
    }
  
    getAllProuducts(page:number){
      this.brandService.getAllBrands(page).subscribe( (res)=>{
        this.proudctList.set(res.data);
        this.totalNumber.set(res.results)
        
  console.log(this.proudctList());
      })
    }

    changePage(newPage:number):void{
      this.page=newPage;

      this.getAllProuducts(this.page);
    }

  //   getAllProuducts2(){
  //     this.brandService.getAllBrands2().subscribe( (res)=>{
  //       this.proudctList.set(res.data);
        
  // console.log(this.proudctList());
  //     })
  //   }
}
