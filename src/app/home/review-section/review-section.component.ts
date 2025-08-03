import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-review-section',
  templateUrl: './review-section.component.html',
  styleUrl: './review-section.component.css'
})
export class ReviewSectionComponent {
  @Input() reviews: any; // Input property to receive review data from parent component

  stars: string[] = []; // Array to hold star icons based on rating

  constructor() { }

}
