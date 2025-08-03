import { Component, ElementRef } from '@angular/core';
import { AuthService } from '../../Authentication/auth.service';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../services/token.storage.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  constructor(private authService: AuthService, private elementRef: ElementRef,private router:Router,private token:TokenStorageService) {}
  showProfileMenu: boolean = false;

  isLoggedIn(): boolean {
    return this.token.getToken()? true : false ;
  }

  toggleProfileMenu(event: Event) {
    event.stopPropagation(); 
    this.showProfileMenu = !this.showProfileMenu;
    if (this.showProfileMenu) {
      setTimeout(() => {
        this.elementRef.nativeElement.ownerDocument.addEventListener('click', this.onDocumentClick);
      });
    } else {
      this.elementRef.nativeElement.ownerDocument.removeEventListener('click', this.onDocumentClick);
    }
  }

  stopPropagation(event: Event) {
    event.stopPropagation(); 
  }

  signOut() {
    this.token.signOut();
  }

  onDocumentClick = (event: Event) => {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.showProfileMenu = false;
      this.elementRef.nativeElement.ownerDocument.removeEventListener('click', this.onDocumentClick);
    }
  };

  dashboard(){
    this.router.navigate(['/dashboard'])
  }

  checkRoute(){
    return this.router.url
  }


}
