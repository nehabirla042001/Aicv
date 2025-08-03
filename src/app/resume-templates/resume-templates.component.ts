import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TemplatesService } from './templates.service';
import { DomSanitizer } from '@angular/platform-browser';
import { MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resume-templates',
  templateUrl: './resume-templates.component.html',
  styleUrl: './resume-templates.component.css',
  standalone: true,
  imports: [CommonModule, FormsModule, MatDialogModule, HttpClientModule]
})
export class ResumeTemplatesComponent implements OnInit {

  tempImage: any = [];
  isModalOpen = false;
  selectedTemplate: any;


  data: any[] = [];
  currentPage: number = 1;
  pageSize: number = 10;//10
  totalItems: number = 0;//100
  totalPages: number = 0;
  alltempImage: any[] = [];

  constructor(private templateService: TemplatesService, private sanitizer: DomSanitizer, private dialog: MatDialog, private router:Router) { }


  ngOnInit(): void {
    this.getTemplates()
  }

  updateData(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.tempImage = this.alltempImage.slice(startIndex, endIndex);
  }

  onPageChange(pageNumber: number): void {
    if (pageNumber >= 1 && pageNumber <= this.totalPages) {
      this.currentPage = pageNumber;
      this.updateData();
    }
  }

  onNext(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updateData();
    }
  }

  onPrevious(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updateData();
    }
  }

  generatePageNumbers(): number[] {
    return Array(this.totalPages).fill(0).map((x, i) => i + 1);
  }

  openDialog(resumeDetails: any) {
    this.selectedTemplate = resumeDetails
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  useTemplate=()=>{
    sessionStorage.setItem('templateId',this.selectedTemplate.temp_id)
    this.router.navigate(['/create-resume'])
  }

  getTemplates = async () => {
    let res = await this.templateService.GetTemplates()
    res?.data.map((img: any) => {
      // let objectURL = 'data:image/jpeg;base64,' + img.temp_photo_png;
      // let image = this.sanitizer.bypassSecurityTrustUrl(objectURL)
      this.alltempImage.push({temp_id:img.temp_id,temp_photo_url:img.temp_photo_url})
      this.totalItems = this.alltempImage.length;
      this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      this.updateData();
    })
  }
}

