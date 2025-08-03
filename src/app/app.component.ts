import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoaderService } from './services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'AI_CV';
  
  constructor(private router: Router, public loader: LoaderService) {}

  ngOnInit(): void {
  }

  checkRoute() {
    return this.router.url;
  }
}
