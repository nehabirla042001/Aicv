import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.developement';
import { AxiosService } from '../services/axiosReq.interceptor';
import { ToastrService } from 'ngx-toastr';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private isLoggedInStatus: boolean = false;
  private username: string = '';


  constructor(private axios:AxiosService,private toastr: ToastrService) { }

  async Login(UserData: any) {
    try{
      let res = await this.axios.post(`${environment.apiUrl}/auth/login/`, UserData);
      this.isLoggedInStatus = true;
      return res?.data;
    }
    catch(err:any){
      this.toastr.error(err?.response.data.message);
      console.log(err);
      return err?.response
    }
    
  }

  // Simulate logout
  logout(): void {
    this.isLoggedInStatus = false;
    localStorage.setItem('user','');
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return this.isLoggedInStatus;
  }


  async CreateAccount(UserData: any) {
    try {
      let res = await this.axios.post(`${environment.apiUrl}/auth/signup/`, UserData);
      this.isLoggedInStatus = true;
      return res?.data;
    } catch (err:any) {
      return err?.response
    }
  }

  async VerifyOtp(Otp: any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/auth/verify_otp/`, Otp);
      return res?.data;
    } catch (err:any) {
      return err?.response
    }
  }
  
}
