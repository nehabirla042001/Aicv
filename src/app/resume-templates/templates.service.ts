import { Injectable } from '@angular/core';
import { AxiosService } from '../services/axiosReq.interceptor';
import { environment } from '../../environments/environment.developement';

@Injectable({
  providedIn: 'root'
})
export class TemplatesService {

  constructor(private axios:AxiosService) {}

  async GetTemplates(){
    try {
      let res = await this.axios.post(`${environment.apiUrl}/get_template_image_data/`)
      return res?.data;
    } catch (error:any) {
      console.log(error)
      return error?.response
    }
  }
}
