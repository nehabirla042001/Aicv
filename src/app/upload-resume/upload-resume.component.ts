import { Component } from '@angular/core';
import { UploadResumeService } from './upload-resume.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-upload-resume',
  templateUrl: './upload-resume.component.html',
  styleUrl: './upload-resume.component.css'
})
export class UploadResumeComponent {

  constructor(private uploadResumeService:UploadResumeService, private router:Router){}

  async uploadFile(fileInput: any) {
    const file = fileInput.files[0];
    const formData = new FormData();
    formData.append('resume', file);
    let res = await this.uploadResumeService.uploadResume(formData)
    res && this.router.navigate(['/dashboard'])
  }
}
