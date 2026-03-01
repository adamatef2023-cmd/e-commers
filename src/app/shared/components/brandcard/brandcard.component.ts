import { Component, inject, input } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../features/services/cart/cart.service';
import { WishlisService } from '../../../features/services/wishlis/wishlis.service';
import { Product } from '../../models/iBrand';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-brandcard',
  imports: [RouterLink],
  templateUrl: './brandcard.component.html',
  styleUrl: './brandcard.component.scss',
})
export class BrandcardComponent {

  
    // prouductService:ProuductService= inject(ProuductService);
  
[x: string]: any;
  Product=input<Product>({} as Product)
  // data=input<Data>([] as Data)
item: any;

  // isLClicked :boolean = false;




 cartService:CartService = inject(CartService);
 wishlisService:WishlisService = inject(WishlisService);
  toastr = inject(ToastrService);


 
}
