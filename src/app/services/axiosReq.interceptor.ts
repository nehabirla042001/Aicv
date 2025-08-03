// axios.service.ts
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from 'axios';
import { Injectable } from '@angular/core';
import { LoaderService } from './loader.service';
import { CookieStorageService } from './cookie.storage.service';

@Injectable({
  providedIn: 'root'
})
export class AxiosService {
  private axiosInstance: AxiosInstance;

  constructor(private loader:LoaderService,private cookieService: CookieStorageService) {
    this.axiosInstance = axios.create();
    this.setupInterceptors();
  }

  private setupInterceptors() {
    
   
    this.axiosInstance.interceptors.request.use(
      (config) => {
        const regex = /\/auth\/login/;
        if (!regex.test(config.url!)) {
          const token = this.cookieService.getCookie('auth-token');
          config.headers['Authorization'] = `Bearer ${token}`;
        }
        this.loader.showLoader(); 
        return config;
      },
      (error: any) => {
        this.loader.hideLoader();
        return Promise.reject(error);
      }
    );

    this.axiosInstance.interceptors.response.use(
      (response) => {
        // Hide loader when request completes successfully
        this.loader.hideLoader();
        return response;
      },
      (error) => {
        // Hide loader and handle errors
        this.loader.hideLoader();
        return Promise.reject(error);
      }
    );

  }

  
  

  get(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
    return this.axiosInstance.get(url, config);
  }

  post(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
    return this.axiosInstance.post(url, data, config);
  }

  put(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<any>> {
    return this.axiosInstance.put(url, data, config);
  }

  // Other methods can be added if required
}
