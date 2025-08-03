import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SignupComponent } from './Authentication/signin/signup/signup.component';
import { TexteditorComponent } from './utils/texteditor/texteditor.component';
import { UploadResumeComponent } from './upload-resume/upload-resume.component';
import { AuthGuard } from './Authentication/auth-guard.service';
const routes: Routes = [
  {path:'', component:HomeComponent},
  {path:'account', component:SignupComponent,},
  {path:'uploadresume', component:UploadResumeComponent, canActivate:[AuthGuard]},
  {path:'editor', component:TexteditorComponent},
  {path:'dashboard', loadComponent:()=>import('./dashboard/dashboard.component').then(m=>m.DashboardComponent), canActivate:[AuthGuard]},
  {path:'score', loadComponent:()=>import('./resume-score/resume-score.component').then(m=>m.ResumeScoreComponent), canActivate:[AuthGuard]},
  {path:'finalScore', loadComponent:()=>import('./resume-score/resume-score.component').then(m=>m.ResumeScoreComponent), canActivate:[AuthGuard]},
  {path:'templates', loadComponent:()=>import('./resume-templates/resume-templates.component').then(m=>m.ResumeTemplatesComponent), canActivate:[AuthGuard]},
  {path:'create-resume', loadComponent:()=>import('./create-resume/create-resume.component').then(m=>m.CreateresumeComponent), canActivate:[AuthGuard]},


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
