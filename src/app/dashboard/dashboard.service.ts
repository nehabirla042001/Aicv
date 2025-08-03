import { Injectable } from '@angular/core';
import { AxiosService } from '../services/axiosReq.interceptor';
import { environment } from '../../environments/environment.developement';

@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  constructor(private axios:AxiosService) { }

  async UploadResume(resume:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/upload_resume/`,resume)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async GetPdf(){
    try {
      let res = await this.axios.get(`${environment.apiUrl}/get_pdf/`)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async Jdprediction(Jd:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/jd_prediction/`,Jd)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }  

}
