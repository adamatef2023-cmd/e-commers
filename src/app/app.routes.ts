import { CategorydetailsComponent } from './features/components/categorydetails/categorydetails.component';
import { Routes } from '@angular/router';
import { HomeComponent } from './features/components/home/home.component';
import { CartComponent } from './features/components/cart/cart.component';
import { ProductsComponent } from './features/components/products/products.component';
import { CategoriesComponent } from './features/components/categories/categories.component';
import { BrandsComponent } from './features/components/brands/brands.component';
import { LoginComponent } from './core/components/auth/login/login.component';
import { RegisterComponent } from './core/components/auth/register/register.component';
import { NotfoundComponent } from './features/components/notfound/notfound.component';
import { authGuard } from './core/guards/auth/auth-guard';
import { ForgetpasswordComponent } from './core/components/auth/forgetpassword/forgetpassword.component';
import { ProductdetailsComponent } from './features/components/productdetails/productdetails.component';
import { WishlistComponent } from './features/components/wishlist/wishlist.component';
import { ShappingadressComponent } from './features/components/shappingadress/shappingadress.component';
import { AllordersComponent } from './features/components/allorders/allorders.component';
import { BranddetailsComponent } from './features/components/branddetails/branddetails.component';
import { guestsGuard } from './core/guards/guest/guests-guard';

export const routes: Routes = [
    {path:'home',component:HomeComponent,title:'home'},

    {path:'',redirectTo:'home',pathMatch:'full'},
    {path:'cart' , canActivate:[authGuard],component:CartComponent,title:'cart'},
    {path:'products',component:ProductsComponent,title:'products'},
    {path:'productdetails/:id',component:ProductdetailsComponent,title:'productdetails'},
    {path:'categorydetails/:id',component:CategorydetailsComponent,title:'categorydetails'},
    {path:'branddetails/:id',component:BranddetailsComponent,title:'branddetails'},
    {path:'categories',component:CategoriesComponent,title:'categories'},
    {path:'brands',component:BrandsComponent,title:'brands'},
    {path:'login', canActivate:[guestsGuard],component:LoginComponent,title:'login'},
    {path:'register', canActivate:[guestsGuard],component:RegisterComponent,title:'register'},
    {path:'forgetPassword', canActivate:[guestsGuard],component:ForgetpasswordComponent,title:'forgetPassword'},
    {path:'shappingadress/:id',component:ShappingadressComponent,title:'shappingadress'},
    {path:'allorders',component:AllordersComponent,title:'allorders'},
    {path:'wishlist',component:WishlistComponent,title:'wishlist'},
    {path:'**',component:NotfoundComponent,title:'notfound'},
];
