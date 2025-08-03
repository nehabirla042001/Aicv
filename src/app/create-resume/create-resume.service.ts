import { Injectable } from '@angular/core';
import { AxiosService } from '../services/axiosReq.interceptor';
import { environment } from '../../environments/environment.developement';
import { HttpHeaders } from '@angular/common/http';
import { AxiosHeaders } from 'axios';

@Injectable({
  providedIn: 'root'
})
export class CreateResumeService {

  constructor(private axios:AxiosService) { }

  async getTemplate(tempId:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/get_template/`,tempId)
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

  async getPersonalData(){
    try {
      let res = await this.axios.get(`${environment.apiUrl}/get_personal_data/`)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async updatePersonalData(data:any){
    try {
      let res = await this.axios.put(`${environment.apiUrl}/update_personal_data/`,data)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async HtmlToPdf(Html:any){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/html_to_pdf/`,Html ,{responseType: 'blob'})
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async generateProject (jobRole:any) {
    try {
      let res = await this.axios.post(`${environment.apiUrl}/project_generator/`,jobRole)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async generateSummary (formdata:any) {
    try {
      let res = await this.axios.post(`${environment.apiUrl}/summery_generate/`,formdata)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }

  async getJdSkills(Jd:any) {
    try {
      let res = await this.axios.post(`${environment.apiUrl}/JD_skills/`,Jd)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }
  
  async enhanceText (text:any) {
    try {
      let res = await this.axios.post(`${environment.apiUrl}/enhance_text/`,text)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }
  
}
