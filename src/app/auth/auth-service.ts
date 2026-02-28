import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginUser, RegisterUser } from '../model/model';
import { tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(private http: HttpClient) { }
  private BaseUrl: string = "https://api.freeapi.app/api/v1/users";
  private TodoBaseUrl: string = "https://api.freeapi.app/api/v1"

  // register 
  SingUpFun(data: RegisterUser) {
    return this.http.post(`${this.BaseUrl}/register`, data);
  }

  // login
  LoginFun(data: LoginUser) {
    return this.http.post(`${this.BaseUrl}/login`, data).pipe(
      tap((res: any) => {
        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('refreshToken', res.data.refreshToken);
      })
    )
  }

  // logout
  LogoutFun() {
    localStorage.clear();
  }

  // get token
  GetTokenFun() {
    return localStorage.getItem("refreshToken")
  }

  // login check
  isLoggedIn() {
    return !!this.GetTokenFun()
  }

  // RefreshToken
  RefreshToken() {
    const refresh = localStorage.getItem('refreshToken');
    return this.http.post(`${this.BaseUrl}/refresh-token`, { refresh }).pipe(
      tap((res: any) => {
        console.log("resreffffff: ", res);
        localStorage.setItem('accessToken', res.data.accessToken)
      })
    )
  }

  // ***********************************All Todo APi Call***********************************************

  // get All todo
  GetAllTodo() {
    return this.http.get(`${this.TodoBaseUrl}/todos`);
  }

  // Add Todo
  AddTodo(value: any) {
    return this.http.post(`${this.TodoBaseUrl}/todos`, value)
  }


  //delete todo
  TodoDelete(id: string) {
    console.log("id: ", id);
    return this.http.delete(`${this.TodoBaseUrl}/todos/${id}`)
  }



}
