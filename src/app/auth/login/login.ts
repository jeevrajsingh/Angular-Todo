import { CommonModule, NgClass } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { LoginUser, RegisterUser } from '../../model/model';
import { AuthService } from '../auth-service';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [NgClass, FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private apptital: Title, private ServiceData: AuthService, private toster: ToastrService, private cd: ChangeDetectorRef, private router: Router) { }

  isToggel: boolean = true;
  user: LoginUser = {
    name: '',
    password: ''
  }
  user1: RegisterUser = {
    name: '',
    email: '',
    password: ''
  }

  //user register
  UserRegister(value: RegisterUser) {
    this.ServiceData.SingUpFun(value).subscribe({
      next: (res) => {
        console.log("Register : ", res);
        localStorage.setItem("user",JSON.stringify((res as any).data))
        this.UpdateToggle(true)
        this.cd.detectChanges();
        this.toster.success("User Register SuccessFul !! ", "Success");
      }, error: (error) => {
        if (error.error.success == false) {
          this.toster.warning(error.error.message || 'Registration failed', "warning");
        } else {
          this.toster.error(error.error.message || 'Registration failed');
        }
      }
    })

  }

  // user login
  UserLogin(value: LoginUser) {
    this.ServiceData.LoginFun(value).subscribe({
      next: (res) => {
        console.log("Login : ", res);
        this.router.navigateByUrl('/dashbord')
        this.toster.success("User logged in successfully")
      }, error: (error) => {
        this.toster.warning(error.error.message)
      }
    })
  }


  UpdateToggle(value: boolean) {
    if (value == true) {
      this.apptital.setTitle("Login");
    } else {
      this.apptital.setTitle("Register");
    }
    this.isToggel = value;
  }


}
