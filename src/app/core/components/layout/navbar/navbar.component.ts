import { Component, effect, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { FlowbiteService } from '../../../services/flowbit/flowbite.service';
import { initFlowbite } from 'flowbite';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { AuthService } from '../../../services/auth/auth.service';
import { CartService } from '../../../../features/services/cart/cart.service';
import { TranslatePipe } from '@ngx-translate/core';
import { MytranclateService } from '../../../services/mytranclate/mytranclate.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive,TranslatePipe],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit {

  mytranclateService:MytranclateService = inject(MytranclateService);

  cartItem: WritableSignal<number> = signal<number>(0)

  isLogin :boolean=false;

  constructor(private flowbiteService: FlowbiteService , public authService:AuthService, public cartService:CartService) {
    effect(() => {
      if (this.authService.userData() !=null) {
        this.isLogin = true;
      }
      else{
        this.isLogin = false
      }
    })
  }

  ngOnInit(): void {

    this.cartService.NuOfCartItems.subscribe({
      next:data =>{

        this.cartItem.set(data)
      }
    })
    

  // this.authService.userData.subscribe( data =>{
  //   if (data !=null) {
  //     this.isLogin=true;
      
  //   }
  //   else{
  //     this.isLogin=false;
  //   }
  // })

    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite();
    });
  }

}
