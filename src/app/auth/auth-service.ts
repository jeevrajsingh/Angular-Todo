import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginUser, RegisterUser } from '../model/model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) { }
  private BaseUrl: string = "https://api.freeapi.app/api/v1/users"

  // register 
  SingUpFun(data: RegisterUser) {
    return this.http.post(`${this.BaseUrl}/register`, data);
  }

  // login
  LoginFun(data: LoginUser) {
    return this.http.post(`${this.BaseUrl}/login`, data);
  }

}
