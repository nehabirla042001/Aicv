import { Injectable } from '@angular/core';
import { CookieStorageService } from './cookie.storage.service';
import { Router } from '@angular/router';

const TOKEN_KEY = 'auth-token';
const REFRESHTOKEN_KEY = 'auth-refreshtoken';
const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class TokenStorageService {
  constructor(private cookieService: CookieStorageService,private routes:Router) { }

  signOut(): void {
    // window.sessionStorage.clear();
    // window.location.href = '';
    this.cookieService.deleteCookie(TOKEN_KEY);
    this.cookieService.deleteCookie(USER_KEY);
    this.routes.navigate(['/account'])
    
  }

  public saveToken(token: string): void {
    // Use TokenStorageService to save token
    // window.localStorage.removeItem(TOKEN_KEY);
    // window.localStorage.setItem(TOKEN_KEY, token);
    this.cookieService.setCookie(TOKEN_KEY, token)    
    const user = this.getUser();
    if (user.id) {
      // Save token in user object
      this.saveUser({ ...user, accessToken: token });
    }
  }

  public authenticated(): boolean {
    
    let token = this.cookieService.getCookie(TOKEN_KEY)!;
    if(token){
      return true
    }
    return false
  }

  public getToken(): string | null {
    // Use TokenStorageService to retrieve token
    // return window.localStorage.getItem(TOKEN_KEY);
    return this.cookieService.getCookie(TOKEN_KEY)!;

  }

  public saveRefreshToken(token: string): void {
    window.localStorage.removeItem(REFRESHTOKEN_KEY);
    window.localStorage.setItem(REFRESHTOKEN_KEY, token);
  }

  public getRefreshToken(): string | null {
    return window.localStorage.getItem(REFRESHTOKEN_KEY);
  }

  public saveUser(user: any): void {
    // window.localStorage.removeItem(USER_KEY);
    // window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.cookieService.setCookie(USER_KEY, JSON.stringify(user));
  }

  public getUser(): any {
    const user = window.localStorage.getItem(USER_KEY);
    if (user) {
      return JSON.parse(user);
    }

    return {};
  }
}
