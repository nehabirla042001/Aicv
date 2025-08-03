 import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IStepOption } from 'ngx-ui-tour-core';
import { TourMatMenuModule, TourService } from 'ngx-ui-tour-md-menu';

@Component({
  selector: 'app-dashboard',
  template: '',
  styles: '',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TourMatMenuModule]
})
export class DashboardComponent implements OnInit {

  isModalOpen = false;
  selectedTab: string = 'Resume';
  selectedTabModal: string = 'UploadResume';
  currentSlide = 0;
  Jd_prediction: any;
  // resume: any;

  selectedOption: boolean = true;

  data: any[] = [];
  currentPage: number = 1;
  pageSize: number = 3;//10
  totalItems: number = 10;//100
  totalPages: number = 3;
  allData: any[] = Array.from({ length: 10 }, (_, index) => index + 1);
  

  private readonly tourService = inject(TourService);
  private readonly steps: IStepOption[] = [
    {
      anchorId: 'Add-new-resume',
      title: 'Welcome',
      content: 'Welcome to AICV you can start the process to check your ATS score!',
    },
  ];


  constructor( private router: Router, private fb: FormBuilder) {
    
  }

  ngOnInit(): void {
    
    this.updateData()
    this.Jd_prediction = this.fb.group({
      Jd_or_Link: "",      
    })

    this.tourService.initialize(this.steps, {
      enableBackdrop: true,
      backdropConfig: {
        offset: 10,
      },
    });

    this.startTour()
  }

  startTour() {
    this.tourService.start();
  }

  updateData(): void {
    const startIndex = (this.currentPage - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.data = this.allData.slice(startIndex, endIndex);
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

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % 3; // Adjust the number according to the number of slides
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + 3) % 3; // Adjust the number according to the number of slides
  }

  goToSlide(slideIndex: number) {
    this.currentSlide = slideIndex;
  }
}
