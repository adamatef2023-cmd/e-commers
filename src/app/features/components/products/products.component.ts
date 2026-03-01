import { Page } from './../../../../../node_modules/ngx-pagination/lib/pagination-controls.directive.d';
import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { Product } from '../../../shared/models/iprouduct';
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { ProductcardComponent } from '../../../shared/components/productcard/productcard.component';
import { RouterLink } from '@angular/router';
import { SearchproductPipe } from '../../../shared/pipes/searchproduct/searchproduct-pipe';
import { ɵInternalFormsSharedModule, FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import {NgxPaginationModule} from 'ngx-pagination';


@Component({
  selector: 'app-products',
  imports: [ ProductcardComponent, NgxPaginationModule, SearchproductPipe, ProductcardComponent, SearchproductPipe, ɵInternalFormsSharedModule,FormsModule,RouterLink,TranslatePipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss',
})
export class ProductsComponent implements OnInit{

  
    page: number = 1;
    // collection: any[] = someArrayOfThings; 

    userSearch:string='';
    proudctList:WritableSignal<Product[]>=signal<Product[]>([]);
    totalNumber:WritableSignal<number>=signal<number>(0);
  
    prouductService:ProuductService= inject(ProuductService);
  
    ngOnInit(): void{
      this.getAllProuducts(this.page)
    }
  
    getAllProuducts(page:number){
      this.prouductService.getAllProuduct(page).subscribe( (res)=>{
        this.proudctList.set(res.data);
        this.totalNumber.set(res.results)
  // console.log(this.proudctList());
      })
    }

    changePage(newPage:number):void{
      this.page=newPage;

      this.getAllProuducts(this.page);
    }
  //  getAllProuducts2(){
  //     this.prouductService.getAllProuduct2().subscribe( (res)=>{
  //       this.proudctList.set(res.data);
  // // console.log(this.proudctList());
  //     })
  //   }

}
