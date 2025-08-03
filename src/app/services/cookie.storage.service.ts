import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CookieStorageService {
  constructor() { }

  setCookie(key: string, value: string, expireDays: number = 1) {
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + expireDays);
    const cookieValue = encodeURIComponent(value) + (expireDays ? `; expires=${expiryDate.toUTCString()}` : '');
    document.cookie = `${key}=${cookieValue}; path=/`;
  }

  getCookie(key: string): string | undefined {
    const cookies = document.cookie.split(';').map(cookie => cookie.trim());
    for (const cookie of cookies) {
      const [cookieKey, cookieValue] = cookie.split('=');
      if (cookieKey === key) {
        return decodeURIComponent(cookieValue);
      }
    }
    return undefined;
  }

  deleteCookie(key: string) {
    document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  }
}
