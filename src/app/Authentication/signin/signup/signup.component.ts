import { animate, state, style, transition, trigger } from '@angular/animations';
import { Component, HostListener, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TokenStorageService } from '../../../services/token.storage.service';
import { AuthService } from '../../auth.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
  animations: [
    trigger('fadeInOut', [
      state('void', style({
        opacity: 0
      })),
      transition('void <=> *', animate(1000)),
    ])
  ]
})
export class SignupComponent implements OnInit {
  signinForm: FormGroup;
  signupForm: FormGroup;

  signin?:boolean;
  signup?:boolean = true;

  error:any;
  otpScreen:boolean = false;
  constructor(private formBuilder: FormBuilder, private authService:AuthService,private token:TokenStorageService,private router:Router,private toastr: ToastrService) { 
    this.signinForm = {} as FormGroup
    this.signupForm = {} as FormGroup
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (event.key === 'Backspace') {
      const activeElement = document.activeElement as HTMLInputElement;
      if (activeElement.value === '' && activeElement.previousElementSibling) {
        const previousInput = activeElement.previousElementSibling as HTMLInputElement;
        previousInput.focus();
      }
    }
  }

  onInputChange(event: any, nextInput: HTMLInputElement | null) {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, ''); // Replace any non-numeric characters with an empty string
    if (nextInput && input.value !== '' && input.maxLength === input.value.length) {
      nextInput.focus();
    }
  }

  moveToNext(currentInput: HTMLInputElement, nextInput: HTMLInputElement | null, prevInput: HTMLInputElement | null) {
    if (currentInput.value === '') {
      if (prevInput) {
        prevInput.focus();
      }
      return;
    }

    if (nextInput && nextInput.value === '') {
      nextInput.focus();
    }
  }

  ngOnInit(): void {
    if(!this.authService.isLoggedIn()){
      this.router.navigate(['/dashboard'])
    }
    this.signupForm = this.formBuilder.group({
      username: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]*$')]],
      emailID: ['', [Validators.required, Validators.email, Validators.pattern(/[a-zA-Z0-9]+/gu)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      mobileNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      // mobileNumber: ['', [Validators.required, Validators.pattern(/^(\+\d{1,2})?\d{10,12}$/)]]
    },{
      validators: this.passwordMatchValidator 
    });    
    this.signinForm = this.formBuilder.group({
      emailID: ['', [Validators.required, Validators.email, Validators.pattern(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/)]],
      password: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  passwordMatchValidator(formGroup: FormGroup) {
    const password = formGroup.get('password')?.value;
    const confirmPassword = formGroup.get('cnfrmpassword')?.value;
    if (password !== confirmPassword) {
      formGroup.get('cnfrmpassword')?.setErrors({ mismatch: true });
    } else {
      formGroup.get('cnfrmpassword')?.setErrors(null);
    }
  }

  toggleSignin(){
    this.signin = !this.signin 
    this.signup = !this.signup 
  }

  async signIn(){
    if (this.signinForm.valid) {
      // this.loader.showLoader()
      let res = await this.authService.Login(this.signinForm.value);      
      if(res?.success === true){
        this.token.saveToken(res?.accessToken);
        this.token.saveUser({username:res?.name, role:res?.role})
        this.router.navigate([`${res.resume_exists ? '/dashboard' : '/uploadresume'}`])
        // this.loader.hideLoader()
      }else{
        this.error = res?.message.split(':');
        // this.loader.hideLoader()
        // Handle Logged In logic
      }
      }else {
        this.toastr.error("Invalid Form");
      console.error('Invalid form');
    }
  }
  
  async signUp() {
      if (this.signupForm.valid) {
        let userData = {
          "username" : this.signupForm.value.username,
          "password" : this.signupForm.value.password,
          "emailID" : this.signupForm.value.emailID,
          "mobileNumber" : String(this.signupForm.value.mobileNumber)
      }
      let res = await this.authService.CreateAccount(userData); 
    if(res?.success === true){    
        this.otpScreen = !this.otpScreen
      }else{
        console.log('error: ',res?.message)
        this.toastr.error(res?.message);
      }
    } else {
      
      if(this.signupForm.get('username')?.invalid){
        this.toastr.error("User name Invalid")
      }
      if(this.signupForm.get('password')?.invalid){
        this.toastr.error("Password Invalid")
      }
      if(this.signupForm.get('mobileNumber')?.invalid){
        this.toastr.error("MobileNumber Invalid")
      }
      if(this.signupForm.get('emailID')?.invalid){
        this.toastr.error("emailID Invalid")
      }
      console.error('Invalid form');
    }
  }

  async verifyOtp(input1: string, input2: string, input3: string, input4: string, input5: string, input6: string) {
    const otp =  { 
      'emailID':this.signupForm.value.emailID,
      "enter_otp" : input1 + input2 + input3 + input4 + input5 + input6
      }
    let res = await this.authService.VerifyOtp(otp);
    if(res.success === true){
        this.token.saveToken(res?.access_token);
        this.token.saveUser({username:res?.username, role:res?.role})
        this.router.navigate(['/uploadresume'])
    }else{
      console.log('error: ',res?.message)
    }
    // You can perform further actions with the OTP, such as sending it for verification
  }

}
