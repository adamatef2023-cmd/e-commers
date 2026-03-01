import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { CategoryService } from '../../../features/services/category/category.service';
import { Category } from '../../models/iprouduct';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { TranslatePipe } from '@ngx-translate/core';
@Component({
  selector: 'app-categoryslider',
  imports: [ CarouselModule,TranslatePipe],
  templateUrl: './categoryslider.component.html',
  styleUrl: './categoryslider.component.scss',
})
export class CategorysliderComponent implements OnInit {



    customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    rtl:true,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 4
      }
    },
    nav: false
  }

  
  categoryList:WritableSignal<Category[]>=signal<Category[]>([]);
  categoryService:CategoryService=inject(CategoryService);

  ngOnInit(): void {
   this.getAllCategories();
  }

  getAllCategories(){
    this.categoryService.getAllCategories().subscribe( (res): void=>{
      this.categoryList.set(res.data);
      console.log(this.categoryList());
    })
  }


}
