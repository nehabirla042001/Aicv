import { Injectable } from '@angular/core';
import { AxiosService } from '../services/axiosReq.interceptor';

@Injectable({
  providedIn: 'root'
})
export class UploadResumeService {

  constructor(private axios:AxiosService) { }

  async uploadResume(Html:any){
    try {
      let res = await this.axios.post(`https://batacongniphiapibackned.moreyeahs.in/upload_resume/`,Html)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }
}
