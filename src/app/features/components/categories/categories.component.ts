import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Product } from '../../../shared/models/iCategory';
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { RouterLink } from '@angular/router';
import { ProductcardComponent } from '../../../shared/components/productcard/productcard.component';
import { SearchproductPipe } from '../../../shared/pipes/searchproduct/searchproduct-pipe';
import { CategoryService } from '../../services/category/category.service';
import { CategorycardComponent } from "../../../shared/components/categorycard/categorycard.component";
import { TranslatePipe } from '@ngx-translate/core';
import { ɵInternalFormsSharedModule, FormsModule } from '@angular/forms';


@Component({
  selector: 'app-categories',
  imports: [CategorycardComponent, CategorycardComponent, ɵInternalFormsSharedModule,FormsModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss',
})
export class CategoriesComponent implements OnInit {



    userSearch:string='';
    proudctList:WritableSignal<Product[]>=signal<Product[]>([]);
  
    categoryService:CategoryService= inject(CategoryService);
  
    ngOnInit(): void{
      this.getAllProuducts();
  
    }
  
    getAllProuducts(){
      this.categoryService.getAllCategories().subscribe( (res)=>{
        this.proudctList.set(res.data);
  console.log(res.data);
      })
    }
  

}
