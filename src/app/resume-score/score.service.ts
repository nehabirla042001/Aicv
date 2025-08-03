import { Injectable } from '@angular/core';
import { AxiosService } from '../services/axiosReq.interceptor';
import { environment } from '../../environments/environment.developement';

@Injectable({
  providedIn: 'root'
})
export class ScoreService {

  constructor(private axios:AxiosService) { }

  async AtsChecker(Jd:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/Ats_checker/`,Jd)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async PrevAtsScore(){
    try {
      let res = await this.axios.get(`${environment.apiUrl}/previous_ats_score/`)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async atsProgress(Jd:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/ats_progress/`,Jd)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async HtmlToPdf(Html:any){
    try {
      let res = await this.axios.post(`https://batacongniphiapibackned.moreyeahs.in/html_to_pdf/html_to_pdf/`,Html,{responseType: 'blob'})
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

}
