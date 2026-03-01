import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { Todo } from '../../model/model';
import { FormsModule } from "@angular/forms";
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit {

  modelStatus: boolean = false;
  getAllTodo: any[] = [];
  isStatus: boolean = false;
  _userName: string = ''
  _email: string = ''

  userAddData: Todo = {
    title: '',
    description: ''
  }


  constructor(private service: AuthService,
    private toster: ToastrService,
    private cd: ChangeDetectorRef,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.AllTodo();
    let userdata: any = localStorage.getItem('user')
    if (userdata) {
      userdata = JSON.parse(userdata)
      console.log("userdata: ", userdata);
      this._userName = userdata.user.username;
      this._email = userdata.user.email;

    }
  }

  // get All todo
  AllTodo() {
    this.service.GetAllTodo().subscribe({
      next: (res: any) => {
        this.getAllTodo = res.data;
        this.cd.detectChanges();
        if (res.data.length == 0) {
          this.toster.warning("Data Not Available Add now");
        }
      }, error: (error) => {
        this.toster.error(error?.name)
      }
    })
  }

  //create todo
  AddFun(value: Todo) {
    if (!this.isStatus) {
      this.service.CreateTodo(value).subscribe({
        next: (res) => {
          this.toster.success((res as any).message)
          this.AllTodo();
          this.modelStatus = false;
          this.cd.detectChanges();
        }, error: (error) => {
          this.toster.error(error.error.message);
        }
      })
    } else {
      this.UpdateData();
    }
  }

  // edit popup open
  EditFun(edit: any) {
    this.modelStatus = true;
    this.userAddData = { ...edit }
    this.isStatus = true;
    this.cd.detectChanges();
  }

  // update todo
  UpdateData() {
    this.service.UpdateTodo(this.userAddData).subscribe({
      next: (res) => {
        this.AllTodo();
        this.modelStatus = false;
        this.isStatus = false;
        this.cd.detectChanges();
        this.toster.success((res as any).message)
      }, error: (error) => {
        this.toster.error(error.error.message)

      }
    })
  }

  // delete todo
  DeleteFun(Id: string) {
    this.service.TodoDelete(Id).subscribe({
      next: (res: any) => {
        this.AllTodo();
        this.toster.success("Todo deleted successfully")
      }, error: (error) => {
        this.toster.error(error.error.message)
      }
    })
  }

  // model opne and close 
  ModelFun(value: boolean) {
    this.modelStatus = value;
    this.userAddData.title = '';
    this.userAddData.description = '';
    this.cd.detectChanges();
  }

  logOut() {
    this.service.LogoutFun();
    this.router.navigateByUrl('/login');
  }

}
