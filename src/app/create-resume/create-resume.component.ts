import { STEPPER_GLOBAL_OPTIONS } from '@angular/cdk/stepper';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, Inject, OnDestroy, OnInit, Renderer2, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { Editor, NgxEditorModule, Toolbar } from 'ngx-editor';
import { TexteditorComponent } from '../utils/texteditor/texteditor.component';
import { CreateResumeService } from './create-resume.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCalendar, MatDatepickerModule } from '@angular/material/datepicker';
import { default as _rollupMoment } from 'moment';

import { MAT_MOMENT_DATE_ADAPTER_OPTIONS, MomentDateAdapter, provideMomentDateAdapter } from '@angular/material-moment-adapter';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MatDateFormats,
  provideNativeDateAdapter,
} from '@angular/material/core';
import * as _moment from 'moment';
import pdfmake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
pdfmake.vfs = pdfFonts.pdfMake.vfs;
export const MY_FORMATS = {
  parse: {
    dateInput: 'MM/YYYY',
  },
  display: {
    dateInput: 'MMM, YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMM YYYY',
  },
};

const moment = _rollupMoment || _moment;

@Component({
  selector: 'app-create-resume',
  templateUrl: './create-resume.component.html',
  styleUrl: './create-resume.component.css',
  standalone: true,
  imports: [CommonModule, NgxEditorModule, FormsModule, ReactiveFormsModule, TexteditorComponent,
    MatStepperModule, MatProgressBarModule, MatChipsModule, MatIconModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatCalendar],
  providers: [{
    provide: STEPPER_GLOBAL_OPTIONS, useValue: { showError: true },
  }, {
    provide: DateAdapter,
    useClass: MomentDateAdapter,
    deps: [MAT_DATE_LOCALE, MAT_MOMENT_DATE_ADAPTER_OPTIONS]
  },

  { provide: MAT_DATE_FORMATS, useValue: MY_FORMATS },]
})



export class CreateresumeComponent implements OnInit {

  date = new FormControl(moment());
  selectedStep = 0;
  exampleHeader = ExampleHeader;
  editor!: Editor;
  Educationeditor1!: Editor;
  Educationeditor2!: Editor;
  Experianceeditor1!: Editor;
  Experianceeditor2!: Editor;
  toolbar: Toolbar = [
    ['bold', 'italic', 'underline', 'bullet_list']
  ];

  resumeTitle = 'Resume 2';
  resumeSections = [
    'Profile',
    'Professional Summary',
    'Projects',
    'Education',
    'Skills',
    // 'Additonal',
  ]

  resumeTemplate: any;
  interests: any;
  AtsScore: any;
  color: any;

  data: any;
  result: any;

  personalData: any;
  html!: SafeHtml;
  selectedProject: any;

  JdSkills?: string[];
  // resume_skills:any;
  selectedSkills:string[] = [];
  suggestedSkills:string[] = [];
  displaySkills: any;

  steps = [
    { label: 'Profile' },
    { label: 'Experience' },
    { label: 'Education' },
    { label: 'Projects' },
    { label: 'Skills' },

  ]

  currentSection: any;

  personalDetails = {} as FormGroup
  experience = {} as FormGroup
  education = {} as FormGroup
  project_data = {} as FormGroup
  resume = true;
  educationData = [{
    college_name: "",
    degree: "",
    passing_year: ''
  }]
  experienceData = [{
    job_title: "",
    company: "",
    start_date: '',
    end_date: '',
    city: '',
    description: '',
  }]

  resume_skills: any;

  constructor(private formBuilder: FormBuilder, private crSerivce: CreateResumeService, private sanitizer: DomSanitizer, private router: Router, private _elementRef: ElementRef, private renderer: Renderer2,) { }


  goBack(stepper: MatStepper) {
    stepper.previous();
  }

  goForward(stepper: MatStepper) {
    stepper.next();
  }

  // scrollToSection(sectionId: any) {
  //   // Get the target section
  //   console.log('first')
  //   const targetSection = document.getElementById(sectionId);

  //   // Scroll to the target section
  //   if (targetSection) {
  //     targetSection.scrollIntoView({
  //       behavior: 'smooth', // Add smooth scrolling animation
  //       block: 'start' // Scroll to the top of the section
  //     });
  //   }
  // }

  ngOnInit(): void {
    this.getPersonalData()
    this.Atsprogress()
    this.getTemplate()

    this.editor = new Editor();
    this.Educationeditor1 = new Editor();
    this.Educationeditor2 = new Editor();
    this.Experianceeditor1 = new Editor();
    this.Experianceeditor2 = new Editor();

    this.personalDetails = this.formBuilder.group({
      first_name: [''],
      last_name: [''],
      email: [''],
      phone_number: [''],
      linkedin: [''],
      job_roll: [''],
      location: [''],
      summery: [''],

    });

    this.experience = this.formBuilder.group({
      experience: this.formBuilder.array([
        this.createExperienceEntry(),
        this.createExperienceEntry()
      ])
    })

    this.education = this.formBuilder.group({
      education: this.formBuilder.array([
        this.createEducationEntry(),
        this.createEducationEntry()
      ])
    });

    this.project_data = this.formBuilder.group({
      p1: [''],
      p2: [''],
      p3: [''],
      t1: [''],
      t2: [''],
      t3: [''],
    });

  }

  navigateSection = async (section: any) => {
    switch (this.steps[section.selectedIndex !== 0 ? section.selectedIndex - 1 : section.selectedIndex].label) {
      case 'Profile':
        this.data = this.personalDetails.getRawValue()
        this.data.summery = this.data.summery.replace('<p>', '').replace('</p>', '')
        this.result = await this.crSerivce.updatePersonalData(this.data)
        this.Atsprogress()
        this.getPersonalData()
        this.getTemplate()
        break;
      case 'Experience':
        this.data = this.experience.getRawValue()
        this.result = await this.crSerivce.updatePersonalData(this.data)
        this.Atsprogress()
        this.getPersonalData()
        this.getTemplate()
        break;
      case 'Education':
        this.data = this.education.getRawValue()
        this.result = await this.crSerivce.updatePersonalData(this.data)
        this.Atsprogress()
        this.getPersonalData()
        this.getTemplate()
        break;
      case 'Projects':
        this.data = this.project_data.getRawValue()
        this.result = await this.crSerivce.updatePersonalData({ 'project_data': this.data })
        this.Atsprogress()
        this.getPersonalData()
        this.getTemplate()
        this.getJdSkills()
        break;
      case 'Skills':
        this.result = await this.crSerivce.updatePersonalData({ 'skills': this.resume_skills })
        this.Atsprogress()
        this.getPersonalData()
        this.getTemplate()
        break;
    }
    this.selectedStep = section.selectedIndex
    // this.scrollToSection(section.selectedIndex)
  }

  experianceeditor(number: any) {
    return number === 1 ? this.Experianceeditor1 : this.Experianceeditor2
  }

  edcuationEditor(number: any) {
    return number === 1 ? this.Educationeditor1 : this.Educationeditor2
  }

  showHideResume() {
    this.resume = !this.resume
  }

  createEducationEntry(): FormGroup {
    return this.formBuilder.group({
      degree: [''],
      school: [''],
      start_date: [''],
      end_date: [''],
      city: [''],
      description: [''],
    });
  }

  createExperienceEntry(): FormGroup {
    return this.formBuilder.group({
      job_title: [''],
      company: [''],
      start_date: [''],
      end_date: [''],
      city: [''],
      description: ['']
    });
  }

  get educationArray(): FormArray {
    return this.education.get('education') as FormArray;
  }

  get experienceArray(): FormArray {
    return this.experience.get('experience') as FormArray;
  }

  addEducationEntry(): void {
    this.educationArray.push(this.createEducationEntry());
  }

  removeEducationEntry(index: number): void {
    this.educationArray.removeAt(index);
  }

  async getTemplate() {
    let temp = sessionStorage.getItem('templateId')
    this.resumeTemplate = await this.crSerivce.getTemplate({ temp_id: temp })
    this.html = this.sanitizer.bypassSecurityTrustHtml(this.resumeTemplate)
  }

  async Atsprogress() {
    let data = new FormData()
    let jd = String(sessionStorage.getItem('JD'))
    data.append('JD', jd)
    let progress = await this.crSerivce.atsProgress(data)
    let nameElement = this._elementRef.nativeElement.querySelector('.mdc-linear-progress__bar-inner');
    this.renderer.removeStyle(nameElement, 'border-color'); // Remove existing border color
    this.AtsScore = progress['Overall ATS Score']
    this.color = this.AtsScore < 40 ? '#D9534F' : this.AtsScore < 65 ? '#F0AD4E' : '#5CB85C'
    this.renderer.setStyle(nameElement, 'border-color', `${this.color}`);
    this.renderer.setStyle(nameElement, 'border-radius', `10px`)
  }

  async getPersonalData() {
    this.personalData = await this.crSerivce.getPersonalData()

    this.personalDetails.patchValue({
      first_name: this.personalData.data.first_name,
      last_name: this.personalData.data.last_name,
      email: this.personalData.data.email,
      phone_number: this.personalData.data.phone_number,
      linkedin: this.personalData.data.linkedin,
      location: this.personalData.data.location,
      summery: this.personalData.data.summery,
      job_roll: this.personalData.data.job_roll
    })

    this.educationData = this.personalData.data.education

    this.educationData.forEach((entry, index) => {
      const educationGroup = this.educationArray.at(index);
      if (educationGroup) {
        educationGroup.patchValue(entry);
      }
    });

    this.experienceData = this.personalData.data.experience

    this.experienceData.forEach((entry, index) => {
      const experianceGroup = this.experienceArray.at(index);
      if (experianceGroup) {
        experianceGroup.patchValue(entry);
      }
    });

    this.project_data.patchValue({
      p1: this.personalData.data.project_data.p1,
      p2: this.personalData.data.project_data.p2,
      p3: this.personalData.data.project_data.p3,
      t1: this.personalData.data.project_data.t1,
      t2: this.personalData.data.project_data.t2,
      t3: this.personalData.data.project_data.t3
    })

    this.resume_skills = this.personalData.data.resume_skills
    this.selectedSkills = this.resume_skills
  }

  async getJdSkills() {
    let data = new FormData
    let jd = String(sessionStorage.getItem('JD'))
    data.append('Description', jd)
    this.JdSkills = await this.crSerivce.getJdSkills(data)
    // this.JdSkills?.map((Skill: any) => (!this.suggestedSkills.includes(Skill) && (this.suggestedSkills.push(Skill))))
  }

  addRemoveSkill(skill:string){
    this.selectedSkills.includes(skill) ? (this.selectedSkills = this.selectedSkills.filter((skills:any)=>(skills !== skill))) : this.selectedSkills.push(skill)
    !this.suggestedSkills.includes(skill) ? this.suggestedSkills.push(skill) : (this.suggestedSkills = this.suggestedSkills.filter((skills:any)=>(skills !== skill)))
  }

  async downloadPdf() {
    let domElement = this._elementRef.nativeElement.querySelector(`#my`);
    let elementString = domElement.outerHTML;
    var formdata = new FormData();
    formdata.append("html_code", elementString)
    let response = await this.crSerivce.HtmlToPdf(formdata)
    debugger
    if (response instanceof Blob) {
      const blob = new Blob([response], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${this.personalData.data.Person_name}'s_resume.pdf`;
      document.body.appendChild(a);
      setTimeout(() => {
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      }, 0);

    } else {
      console.error('Response is not a Blob');
    }
  }

  selectTemplate() {
    this.router.navigate(['/templates'])
  }

  async generateProject(id: any) {

    let jobRole = String(sessionStorage.getItem('Job_role'))
    let res = await this.crSerivce.generateProject({ "job_role": jobRole })

    switch (id) {
      case 1:
        this.project_data.patchValue({
          p1: res.value,
          t1: res.title
        })
        break;
      case 2:
        this.project_data.patchValue({
          p2: res.value,
          t2: res.title
        })
        break;
      case 3:
        this.project_data.patchValue({
          p3: res.value,
          t3: res.title
        })
        break;
    }
  }

  async generateSummary() {
    let data = new FormData()
    let jobRole = String(sessionStorage.getItem('Job_role'))
    let jd = String(sessionStorage.getItem('JD'))
    data.append("job_roll", jobRole)
    data.append("Description", jd)
    let res = await this.crSerivce.generateSummary(data)
    this.personalDetails.patchValue({
      summery: res.summery
    })
  }

  async enhanceText(call: any) {
    switch (call) {
      case 0:
        {
          let data = new FormData()
          let summery = this.personalDetails.getRawValue().summery
          data.append('text', summery)
          let res = await this.crSerivce.enhanceText(data)
          this.personalDetails.patchValue({
            summery: res.text
          })
        }
        break;
      case 1:
        {
          let data = new FormData()
          let p = this.project_data.getRawValue().p1
          data.append('text', p)
          let res = await this.crSerivce.enhanceText(data)
          this.project_data.patchValue({
            p1: res.text
          })
        }
        break;
      case 2:
        {
          let data = new FormData()
          let p = this.project_data.getRawValue().p2
          data.append('text', p)
          let res = await this.crSerivce.enhanceText(data)
          this.project_data.patchValue({
            p2: res.text
          })
        }
        break;
      case 3:
        {
          let data = new FormData()
          let p = this.project_data.getRawValue().p3
          data.append('text', p)
          let res = await this.crSerivce.enhanceText(data)
          this.project_data.patchValue({
            p3: res.text
          })
        }
        break;
    }

  }

  async checkFinalScore() {
    this.result = await this.crSerivce.updatePersonalData({ 'skills': this.resume_skills })
    this.router.navigate(['/finalScore'])
  }

  onaddskills(event: any) {
    this.suggestedSkills.push(event.target.value)
    event.target.value = '';
  }

  updateTemplates(event: any, editorId: any) {
    if (editorId == 'grid-summery') {
      if (event.inputType == 'insertText') {
        let nameElement =
          this._elementRef.nativeElement.querySelector('#summery');
        if (nameElement) {
          nameElement.innerText = event.target.innerText;
          this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
          this.renderer.setStyle(nameElement, 'padding', '2px'); // Adding padding as per your requirement
        }
      }
    }
    if (editorId == 'description_exp0') {
      if (event.inputType == 'insertText') {
        let nameElement =
          this._elementRef.nativeElement.querySelector('#description_exp');
        if (nameElement) {
          nameElement.innerText = event.target.innerText;
          this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
          this.renderer.setStyle(nameElement, 'padding', '2px'); // Adding padding as per your requirement
        }
      }
    }

    if (editorId == 'description_exp1') {
      if (event.inputType == 'insertText') {
        let nameElement =
          this._elementRef.nativeElement.querySelector('#description_exp1');
        if (nameElement) {
          nameElement.innerText = event.target.innerText;
          this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
          this.renderer.setStyle(nameElement, 'padding', '2px'); // Adding padding as per your requirement
        }
      }
    }
  }

  updateTemplate(event: any,) {
    // if(event.target){
    switch (event.target.id) {
      case "grid-first_name":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#first_name');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'w-fit')
          this.renderer.addClass(nameElement, 'py-2')
          this.renderer.addClass(nameElement, 'py-2')
          // this.renderer.addClass(nameElement,'text-black')
          // this.renderer.addClass(nameElement,'')
        }
        break;
      case "grid-last_name":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#last_name');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'w-fit')
          this.renderer.addClass(nameElement, 'py-2')
          this.renderer.addClass(nameElement, 'py-2')
          // this.renderer.addClass(nameElement,'text-black')
          // this.renderer.addClass(nameElement,'')
        }
        break;
      case "grid-email":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#email');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement,'')
          this.renderer.addClass(nameElement, 'py-2')
          // this.renderer.addClass(nameElement,'text-black')
          // this.renderer.addClass(nameElement,'rounded-3xl')
        }
        break;
      case "grid-phone":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#phone');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-job_roll":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#jobRoll');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-linked-in":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#linkedin');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-location":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#address');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-job_title0":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#job_title');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-job_title1":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#job_title1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')


        }
        break;
      // case "grid-company":
      //   { 

      //     let nameElement = this._elementRef.nativeElement.querySelector('#company');
      //     nameElement.innerText = event.target.value;
      //     this.renderer.addClass(nameElement, 'bg-[#A0E9EB]')
      //     this.renderer.addClass(nameElement, 'py-2')
      //   }
      //   break;
      case "grid-company0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#company');
          nameElement.innerText = event.target.value;
          // this.renderer.addClass(nameElement, 'bg-[#A0E9EB]')
          // this.renderer.addClass(nameElement, 'py-2')
          this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
          // this.renderer.setStyle(nameElement, 'padding', '2px');
        }
        break;
      case "grid-company1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#company1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-start_date_exp0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#start_date_exp');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-start_date_exp1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#start_date_exp1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-end_date_exp0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#end_date_exp');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-end_date_exp1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#end_date_exp1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-city_exp0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#city_exp');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-city_exp1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#city_exp1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-degree0":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#degree');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
          console.log("d-0");
        }
        break;
      case "grid-school0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#school1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-start_date0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#start_date');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-end_date0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#end_date');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-city0":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#city');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-description0":
        {
          let nameElement =
            this._elementRef.nativeElement.querySelector('#description');
          if (nameElement) {
            nameElement.innerText = event.target.value;

            this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
            this.renderer.setStyle(nameElement, 'padding', '2px');
          }
        }
        break;
      case "grid-degree1":
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#degree1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
          console.log("D-2");
        }
        break;
      case "grid-school1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#school');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-start_date1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#start_date1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-end_date1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#end_date1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-city1":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('#city');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          // this.renderer.addClass(nameElement, 'py-2')
        }
        break;
      case "grid-description1":
        {
          let nameElement =
            this._elementRef.nativeElement.querySelector('#description1');
          if (nameElement) {
            nameElement.innerText = event.target.innerText;
            this.renderer.setStyle(nameElement, 'background-color', '#FFEBA5');
            this.renderer.setStyle(nameElement, 'padding', '2px');

          }
        }
        break;
      case 'grid-project-name0':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#t1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
          this.renderer.addClass(nameElement, 'py-2');
        }
        break;
      case 'grid-project-name1':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#t2');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
          this.renderer.addClass(nameElement, 'py-2');
        }
        break;
      case 'grid-project-name2':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#t3');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
          this.renderer.addClass(nameElement, 'py-2');
        }
        break;
      case 'grid-project-details0':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#p1');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
        }
        break;
      case 'grid-project-details1':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#p2');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
        }
        break;
      case 'grid-project-details2':
        {
          let nameElement = this._elementRef.nativeElement.querySelector('#p3');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]');
        }
        break;
      case "grid-Skills":
        {

          let nameElement = this._elementRef.nativeElement.querySelector('skills');
          nameElement.innerText = event.target.value;
          this.renderer.addClass(nameElement, 'bg-[#FFEBA5]')
          this.renderer.addClass(nameElement, 'py-2')
        }
        break;


    }
    // }else{
    //   let nameElement = this._elementRef.nativeElement.querySelector('.summery');
    //   nameElement.innerText = event;
    //   this.renderer.addClass(nameElement,'bg-[#EEE78E]')
    //   this.renderer.addClass(nameElement,'text-black')
    // }

  }

  // openPDF() {
  //   html2canvas(document.getElementById('my')!).then((canvas) => {

  //     var data = canvas.toDataURL('image/png');
  //     var docDefinition = {
  //       content: [{
  //         image: data,
  //         width: 500,
  //       }]
  //     }
  //     pdfmake.createPdf(docDefinition).download("Score_Details.pdf");
  //   });
  // }


  public openPDF() {

    html2canvas(document.getElementById('my')!).then(canvas => {
      var imgWidth = 208;
      var pageHeight = 295;
      var imgHeight = canvas.height * imgWidth / canvas.width;
      var heightLeft = imgHeight;
      var position = 0;
      const contentDataURL = canvas.toDataURL('image/png');
      // Create a new jsPDF instance
      let pdf = new jsPDF('p', 'mm', 'a4'); // A4 size page of PDF
      // Iterate until all pages are added
      while (heightLeft > 0) {
        pdf.addImage(contentDataURL, 'PNG', 1, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
        position -= 295 // Move to next page
        // Check if more pages are required
        if (heightLeft > 0) {
          pdf.addPage(); // Add a new page
        }
      }

      pdf.save('Score_Details.pdf'); // Generated PDF

    });

  }
}

@Component({
  selector: 'example-header',
  styles: `
    .example-header {
      display: flex;
      align-items: center;
      padding: 0.5em;
    }

    .example-header-label {
      flex: 1;
      height: 1em;
      font-weight: 500;
      text-align: center;
    }
  `,
  template: `
    <div class="example-header">
      <button mat-icon-button (click)="previousClicked('year')">
        <mat-icon>keyboard_double_arrow_left</mat-icon>
      </button>
      <button mat-icon-button (click)="previousClicked('month')">
        <mat-icon>keyboard_arrow_left</mat-icon>
      </button>
      <span class="example-header-label">{{periodLabel}}</span>
      <button mat-icon-button (click)="nextClicked('month')">
        <mat-icon>keyboard_arrow_right</mat-icon>
      </button>
      <button mat-icon-button (click)="nextClicked('year')">
        <mat-icon>keyboard_double_arrow_right</mat-icon>
      </button>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
})
export class ExampleHeader<D> implements OnDestroy {
  private _destroyed = new Subject<void>();

  constructor(
    private _calendar: MatCalendar<D>,
    private _dateAdapter: DateAdapter<D>,
    @Inject(MAT_DATE_FORMATS) private _dateFormats: MatDateFormats,
    cdr: ChangeDetectorRef,
  ) {
    _calendar.stateChanges.pipe(takeUntil(this._destroyed)).subscribe(() => cdr.markForCheck());
  }

  ngOnDestroy() {
    this._destroyed.next();
    this._destroyed.complete();
  }

  get periodLabel() {
    return this._dateAdapter
      .format(this._calendar.activeDate, this._dateFormats.display.monthYearLabel)
      .toLocaleUpperCase();
  }

  previousClicked(mode: 'month' | 'year') {
    this._calendar.activeDate =
      mode === 'month'
        ? this._dateAdapter.addCalendarMonths(this._calendar.activeDate, -1)
        : this._dateAdapter.addCalendarYears(this._calendar.activeDate, -1);
  }

  nextClicked(mode: 'month' | 'year') {
    this._calendar.activeDate =
      mode === 'month'
        ? this._dateAdapter.addCalendarMonths(this._calendar.activeDate, 1)
        : this._dateAdapter.addCalendarYears(this._calendar.activeDate, 1);
  }
}
