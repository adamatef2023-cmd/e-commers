import { Component } from '@angular/core';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
@Component({
  selector: 'app-homeslider',
  imports: [CarouselModule],
  templateUrl: './homeslider.component.html',
  styleUrl: './homeslider.component.scss',
})
export class HomesliderComponent {

    customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: false,
    pullDrag: false,
    dots: true,
    rtl:true,
    navSpeed: 700,
    navText: ['<i class="fas fa-arrow-left">', '<i class="fas fa-arrow-right">'],
    responsive: {
      0: {
        items: 1
      },
    
    },
    nav: true
  }
}
