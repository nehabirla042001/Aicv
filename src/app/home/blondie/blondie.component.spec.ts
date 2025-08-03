import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BlondieComponent } from './blondie.component';

describe('BlondieComponent', () => {
  let component: BlondieComponent;
  let fixture: ComponentFixture<BlondieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BlondieComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BlondieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
