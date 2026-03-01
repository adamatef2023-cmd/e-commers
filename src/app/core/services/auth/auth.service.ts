import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, PLATFORM_ID, signal, WritableSignal } from '@angular/core';
import { forgetPasswordData, logInData, resetCodeData, resetNewPasswordData, signUpData } from '../../../shared/models/data';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../../environment/enviroment';
import { jwtDecode, JwtPayload } from "jwt-decode";
import { isPlatformBrowser } from '@angular/common';
import { Route, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  // userData :BehaviorSubject<null|JwtPayload> = new BehaviorSubject<null|JwtPayload>(null);
  userData :WritableSignal<null|JwtPayload>=signal<null|JwtPayload>(null);

  private router:Router=inject(Router);

  
  constructor(private httpClient:HttpClient ,@Inject(PLATFORM_ID) ID :object ){
    if (isPlatformBrowser(ID)) {
      if (localStorage.getItem('userToken') !=null) {
        this.decodeUserData();
        // console.log(this.decodeUserData());
        
      }
    }
   
  }
    signUp(data:signUpData):Observable<any>
    {
      return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/signup`, data )
    }

    logIn(data:logInData):Observable<any>
    {
      return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/signin`, data )
    }
  
    forgetPassword(data:forgetPasswordData):Observable<any>
    {
      return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/forgotPasswords`, data )
    }

    verifyResetCode(data:resetCodeData):Observable<any>
    {
      return this.httpClient.post(`${environment.baseUrl}/api/v1/auth/verifyResetCode`, data )
    }
    
    resetNewPassword(data:resetNewPasswordData):Observable<any>
    {
      return this.httpClient.put(`${environment.baseUrl}/api/v1/auth/resetPassword`, data )
    }
    
    decodeUserData(){
      const token = localStorage.getItem('userToken')!;
      if (token !==null) {
        try{
      const decoded = jwtDecode(token);
       this.userData.set(decoded);

            
        }
        catch(error){
console.log(error)
        }
      }
      console.log(this.userData(),'userData');

    }


    logOut(){
      localStorage.removeItem('userToken');
      this.userData.set(null);
      this.router.navigate(['login'])
    }
  
}
