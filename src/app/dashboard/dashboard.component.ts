import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IStepOption } from 'ngx-ui-tour-core';
import { TourMatMenuModule, TourService } from 'ngx-ui-tour-md-menu';
import { DashboardService } from './dashboard.service';
import { MatIconModule } from '@angular/material/icon';
import { ToastrService } from 'ngx-toastr';
import { MatCard, MatCardActions, MatCardContent, MatCardTitle } from '@angular/material/card';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TourMatMenuModule,MatIconModule,MatCard,MatCardTitle,MatCardContent,MatCardActions]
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
  pageSize: number = 8;//10
  totalItems: number = 10;//100
  totalPages: number = 3;
  allData: any[] = Array.from({ length: 10 }, (_, index) => index + 1);

  public readonly tourService = inject(TourService);
  private readonly step1: IStepOption[] = [
    {
      anchorId: 'resume-history',
      title: 'Resume History',
      content: 'View your resume creation and editing history here.',
    }    
  ];
  
  private readonly step2:IStepOption[]=[
    {
      anchorId: 'interview-history',
      title: 'Interview History',
      content: 'Review your interview history, including scheduling and outcomes.',
    }
  ]

  private readonly step3:IStepOption[]=[
    {
      anchorId: 'job-search',
      title: 'Job Search',
      content: 'Track your job search journey, from applications to follow-ups.',
    }
  ]

  private readonly step4:IStepOption[]=[
    {
      anchorId: 'add-new-resume',
      title: 'Welcome',
      content: 'Welcome to AICV you can start the process to check your ATS score!',
    }
  ]

  constructor(private toastr: ToastrService,private dasboardService: DashboardService, private router: Router, private fb: FormBuilder) {
    this.showSuccess()
  }

  ngOnInit(): void {
    
    this.updateData()
    this.Jd_prediction = this.fb.group({
      Jd_or_Link: "",      
    })
    this.tourService.initialize(this.step1, {
      enableBackdrop: true,      
      backdropConfig: {
        offset: 3,        
      },
      closeOnOutsideClick:true
    });
    this.startTour()
  }

  InterviewHistory(){
    this.tourService.initialize(this.step2, {
      enableBackdrop: true,      
      backdropConfig: {
        offset: 3,        
      },
      closeOnOutsideClick:true
    });
    this.startTour()
  }

  JobSearch(){
    this.tourService.initialize(this.step3, {
      enableBackdrop: true,      
      backdropConfig: {
        offset: 3,        
      },
      closeOnOutsideClick:true
    });
    this.startTour()
  }

  showSuccess() {
    this.toastr.success('Welcome to Dashboard');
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

  toggleModal() {
    // if(!this.isModalOpen){
    //   let steps: IStepOption[] = [ 
    //   {
    //     anchorId: 'job-title',
    //     title: 'Job Title',
    //     content: 'You can enter the job title you are applying for',
    //   },
    //   {
    //     anchorId: 'jD',
    //     title: 'Job Description',
    //     content: 'You can either enter the job-description or link of the job you are applying for',
    //   },
    //   {
    //     anchorId: 'job-description',
    //     title: 'Job Description',
    //     content: 'You can put the job description here to calculate the ATS score',
    //   },
    //   {
    //     anchorId: 'job-description-link',
    //     title: 'Job Description Link',
    //     content: 'You can put link of the job description to calculate the ATS score',
    //   },
    // ]
    // this.tourService.initialize(steps, {
    //   enableBackdrop: true,
    //   backdropConfig: {
    //     offset: 3,
    //   },
    //   closeOnOutsideClick:true
    // });

    // this.startTour()
    // }
    this.isModalOpen = !this.isModalOpen;
  }

  jdPredictionAndAtsScore = async () => {
    let data = new FormData();
    data.append(`${this.selectedOption ? 'Description' : 'url'}`, this.Jd_prediction.value.Jd_or_Link)
    let res = await this.dasboardService.Jdprediction(data)
    if (res?.success === true) {
      sessionStorage.setItem('JD', res?.JD)
      sessionStorage.setItem('Job_role', res?.Job_role)
      this.router.navigate(['/score'])
    }
  }

  descOrLink(){
    this.selectedOption = !this.selectedOption
  }
  // createFromScratch=()=>{
  //   this.router.navigate(['/Templates'])
  // }

  // getPdf=()=>{
  //   let res = this.dasboardService.GetPdf()    
  // }

}
