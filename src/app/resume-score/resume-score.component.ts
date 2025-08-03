import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Chart, ChartOptions } from 'chart.js/auto';
import { CookieStorageService } from '../services/cookie.storage.service';
import { ScoreService } from './score.service';

@Component({
  selector: 'app-resume-score',
  templateUrl: './resume-score.component.html',
  styleUrls: ['./resume-score.component.css'],
  standalone: true,
  imports:[CommonModule]
})
export class ResumeScoreComponent implements AfterViewInit,OnInit {

  public OverAllScorechart: any;
  public FormattingScorechart: any;
  public RelavancyScorechart: any;
  public ExperienceScorechart: any;
  private FormattingScore!: number;
  private OverAllScore!: number;
  private RelavancyScore!: number;
  private ExperienceScore!:number;
  public UserName:any;
  public ScoreRes = {
    "Experience Message": "",
    "Experience Score": 0,
    "Formatting Message": "",
    "Formatting Score": 0,
    "Overall ATS Message": "",
    "Overall ATS Score": 0,
    "Skill Relevancy Message": "",
    "Skill Relevancy Score": 0,
    "previous_ats_score":0
  }
  prevScore:any;
  compareChart:any;

  ScoreColor(score: number) {
    let color = score <= 40 ? 'red' : score <= 65 ? '#239E9F' : '#7FE47E'
    return color
  }

  constructor(private scoreService: ScoreService, private cookieService:CookieStorageService,public router: Router) { }

  ngOnInit(): void {
    let existingChart = Chart.getChart('OverAllScore');
    let existingChart2 = Chart.getChart('stackedColumnChart');

    if (existingChart) {
      existingChart.destroy();
      }   
    if (existingChart2) {
      existingChart2.destroy();
    } 
  }

  public openPDF(): void {
    // let DATA: any = document.getElementById('score');
    // html2canvas(DATA).then((canvas) => {
    //   let fileWidth = 208;
    //   let fileHeight = (canvas.height * fileWidth) / canvas.width;
    //   const FILEURI = canvas.toDataURL('image/png');
    //   let PDF = new jsPDF('p', 'mm', 'a4');
    //   let position = 0;
    //   PDF.addImage(FILEURI, 'PNG', 0, position, fileWidth, fileHeight);
    //   PDF.save(`${this.UserName}-resume-score.pdf`);
    // });
  }

  ngAfterViewInit(): void {          
    const getAtsScore = async () => {
      let userCookie  = this.cookieService.getCookie('auth-user')
      this.UserName = JSON.parse(decodeURIComponent(userCookie!))['username']
      let data = new FormData();      
      let jd = sessionStorage.getItem('JD');
      data.append("JD", jd!);       
      
      if(this.router.url === '/finalScore'){        
        let data = new FormData()
        let jd = String(sessionStorage.getItem('JD'))
        data.append('JD', jd)
        this.ScoreRes = await this.scoreService.atsProgress(data)        
        this.OverAllScore = this.ScoreRes['Overall ATS Score'];
        this.ExperienceScore = this.ScoreRes['Experience Score']
        this.FormattingScore = this.ScoreRes['Formatting Score'];
        this.RelavancyScore = this.ScoreRes['Skill Relevancy Score'];
        this.prevScore = this.ScoreRes.previous_ats_score
        this.createChart();
        this.createStackedColumnChart()
      }else{
        this.ScoreRes = await this.scoreService.AtsChecker(data);
        this.OverAllScore = this.ScoreRes['Overall ATS Score'];
        this.ExperienceScore = this.ScoreRes['Experience Score']
        this.FormattingScore = this.ScoreRes['Formatting Score'];
        this.RelavancyScore = this.ScoreRes['Skill Relevancy Score'];
        this.prevScore = this.ScoreRes.previous_ats_score
        this.createChart();
      }              
    };
    getAtsScore();     
  }

  

// If the chart exists, destroy it

  

  createBeforeDatasetsDrawFunction(OverAllScore: number) {
    return function (chart: Chart, arg: any) {
      const { ctx, data } = chart;
      const text = OverAllScore;

      const centerX = chart.canvas.width / 2;
      const centerY = chart.canvas.height / 2;

      ctx.save();
      ctx.font = 'bolder 50px sans-serif';
      ctx.fillStyle = 'black';
      const textWidth = ctx.measureText(String(`${text}/100`)).width;
      ctx.fillText(`${text}/100`, centerX - (textWidth / 4), centerY + (50 / 2));
    };
  }

  createChart() {
    this.router.url !== '/finalScore' && (this.OverAllScorechart = new Chart("OverAllScore", {
      type: 'doughnut',
      data: {
        datasets: [{
          label: 'ATS Score',
          data: [this.OverAllScore, 100 - this.OverAllScore],
          backgroundColor: [
            this.ScoreColor(this.OverAllScore),
            '#F3F4F4'
          ],
          borderWidth: 2,
          rotation: -90,
          circumference: 180,
        }]
      },
      plugins:[{
            id:'1',
            beforeDatasetsDraw: (chart: Chart, args: any) => {
              const score = chart.data.datasets[0].data[0];
              const { ctx } = chart;
              const text = `${score}/100`;
              const centerX = chart.width / 2;
              const centerY = chart.height / 2;
  
              ctx.font = 'bolder 2.5rem sans-serif';
              ctx.fillStyle = 'black';
              ctx.textAlign = 'center';
              ctx.fillText(text, centerX, centerY);
            } 
      }],
      options:{
        plugins:{
          tooltip:{
            enabled:false
          }
        },
        cutout:'85%'
      } as ChartOptions
    }))
    

    this.FormattingScorechart = new Chart("FormattingScorechart", {
      type: 'doughnut',
      data: {
        datasets: [{
          label: 'ATS Score',
          data: [this.FormattingScore, 100 - this.FormattingScore],
          backgroundColor: [
            this.ScoreColor(this.FormattingScore),
            '#F3F4F4'
          ],
          borderWidth: 2,
          rotation: 190,
          circumference: 340,
        }]
      },
      plugins:[{
        id:'1',
        beforeDatasetsDraw: (chart: Chart, args: any) => {
          const score = chart.data.datasets[0].data[0];
          const { ctx } = chart;
          const text = `${score}/100`;
          const centerX = chart.width / 2;
          const centerY = chart.height / 2;

          ctx.font = 'bolder 2.5rem sans-serif';
          ctx.fillStyle = 'black';
          ctx.textAlign = 'center';
          ctx.fillText(text, centerX, centerY);
        } 
  }],
  options:{
    plugins:{
      tooltip:{
        enabled:false
      }
    },
    cutout:'85%'
  } as ChartOptions
    });

    this.RelavancyScorechart = new Chart("RelavancyScorechart", {
      type: 'doughnut',
      data: {
        datasets: [{
          label: 'ATS Score',
          data: [this.RelavancyScore, 100 - this.RelavancyScore],
          backgroundColor: [
            this.ScoreColor(this.RelavancyScore),
            '#F3F4F4'
          ],
          borderWidth: 2,
          rotation: 190,
          circumference: 340,
        }]
      },
      plugins:[{      
        id:'1',
        beforeDatasetsDraw: (chart: Chart, args: any) => {
          const score = chart.data.datasets[0].data[0];
          const { ctx } = chart;
          const text = `${score}/100`;
          const centerX = chart.width / 2;
          const centerY = chart.height / 2;
          
          ctx.font = 'bolder 2.5rem sans-serif';
          ctx.fillStyle = 'black';
          ctx.textAlign = 'center';
          ctx.fillText(text, centerX, centerY);
        } 
  }],
  options:{
    plugins:{
      tooltip:{
        enabled:false
      }
    },
    cutout:'85%'
  } as ChartOptions
    });

    this.ExperienceScorechart = new Chart("ExperienceScorechart", {
      type: 'doughnut',
      data: {
        datasets: [{
          label: 'ATS Score',
          data: [this.ExperienceScore, 100 - this.ExperienceScore],
          backgroundColor: [
            this.ScoreColor(this.ExperienceScore),
            '#F3F4F4'
          ],
          borderWidth: 2,
          rotation: 190,
          circumference: 340,
        }]
      },
      plugins:[{      
        id:'1',
        beforeDatasetsDraw: (chart: Chart, args: any) => {
          const score = chart.data.datasets[0].data[0];
          const { ctx } = chart;
          const text = `${score}/100`;
          const centerX = chart.width / 2;
          const centerY = chart.height / 2;
          
          ctx.font = 'bolder 2.5rem sans-serif';
          ctx.fillStyle = 'black';
          ctx.textAlign = 'center';
          ctx.fillText(text, centerX, centerY);
        } 
  }],
  options:{
    plugins:{
      tooltip:{
        enabled:false
      }
    },
    cutout:'85%'
  } as ChartOptions
    });
  }

  createStackedColumnChart(){
  
      // Total value for calculating percentages
      const total = 100;
  
      // Calculate percentages
      const previousScorePercentage = (this.prevScore / total) * 100;
      const newScorePercentage = (this.OverAllScore / total) * 100;
  
     const data = [
       {
         label: `Previous Score ${this.prevScore}`,
         data:  [previousScorePercentage],
        
         backgroundColor:'#FF3B30',
        //  borderColor: 'rgba(255, 99, 132, 1)',
         borderWidth: 1,
         borderRadius: {
          topLeft: 10,
          topRight: 10,
          bottomLeft: 10,
          bottomRight: 10,
        },
          
       },
       {
         label: `New Score ${this.OverAllScore}`,
         data:[newScorePercentage],
      
         backgroundColor:'#7FE47E',
        //  borderColor: 'rgba(54, 162, 235, 1)',
         borderWidth: 1,
         borderRadius: {
          topLeft: 10,
          topRight: 10,
          bottomLeft: 10,
          bottomRight: 10,
        },
        
       },
     ];
     this.compareChart = new Chart('stackedColumnChart', {
       type: 'bar',
       data: {
         labels: [''],
         datasets: data,
       },
       options: {
         indexAxis: 'y',
         responsive: true,
        
         plugins: {
           datalabels: {
             anchor: 'end',
             align: 'end',
             formatter: (ctx:any) => {
               console.log(ctx);
             }            
           }          
         },
         scales: {
           x: { stacked: false,
            display:false,
             ticks: {
               display: false // Remove x-axis labels
             },
             grid: {
               display: false
             }
          
           },
           y: { stacked: true ,
                display:false,
             grid: {
               display: false // remove y axis grid lines
             },
            
           },
         },
      
       } as ChartOptions,
      
      
     });
   }


  continue(){
    this.router.navigate([`${this.router.url !== '/finalScore' ? '/templates' : '/dashboard' }`])
  }
}
