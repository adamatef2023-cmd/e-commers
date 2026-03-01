import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { HomesliderComponent } from "./homeslider/homeslider.component";
import { CategorysliderComponent } from "../../../shared/components/categoryslider/categoryslider.component";
import { ProuductService } from '../../services/prouduct/prouduct.service';
import { Product } from '../../../shared/models/iprouduct';
import { ProductcardComponent } from '../../../shared/components/productcard/productcard.component';
import { SearchproductPipe } from '../../../shared/pipes/searchproduct/searchproduct-pipe';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { WishlisService } from '../../services/wishlis/wishlis.service';

@Component({
  selector: 'app-home',
  imports: [HomesliderComponent, CategorysliderComponent, ProductcardComponent, SearchproductPipe, ɵInternalFormsSharedModule,FormsModule,RouterLink,TranslatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit{

  wishlistItem: WritableSignal<number> = signal<number>(0)

  wishlistService:WishlisService=inject(WishlisService);
  userSearch:string='';
  proudctList:WritableSignal<Product[]>=signal<Product[]>([]);

  prouductService:ProuductService= inject(ProuductService);

  ngOnInit(): void{
    this.getAllProuducts();

     this.wishlistService.NuOfCartItems.subscribe({
      next:data =>{

        this.wishlistItem.set(data)
      }
    })

  }

  getAllProuducts(){
    this.prouductService.getAllProuduct().subscribe( (res)=>{
      this.proudctList.set(res.data);
// console.log(this.proudctList());
    })
  }

}
