import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AuthService } from '../../auth/auth-service';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';
import { Todo } from '../../model/model';
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})

export class Dashboard implements OnInit {

  modelStatus: boolean = false;
  getAllTodo: any[] = [];

  userAddData: Todo = {
    tital: '',
    description: ''
  }

  constructor(private service: AuthService, private toster: ToastrService, private cd: ChangeDetectorRef) { }
  ngOnInit(): void {
    this.AllTodo();
    this.cd.detectChanges();
  }

  // get All todo
  AllTodo() {
    this.service.GetAllTodo().subscribe({
      next: (res: any) => {
        console.log("All Data : ", res);
        this.getAllTodo = res.data;
        if (res.data.length > 0) {
          this.toster.success(res?.message);
        } else {
          this.toster.warning("Data Not Available Add now");
        }
      }, error: (error) => {
        this.toster.error(error?.name)
      }
    })
  }

  // AddFun(value: userAddData) {
  //   console.log("value: ", value);

  // }

  // delete todo
  DeleteFun(Id: string) {
    this.service.TodoDelete(Id).subscribe({
      next: (res: any) => {
        this.AllTodo();
        this.cd.detectChanges();
        this.toster.success("Todo deleted successfully")
      }, error: (error) => {
        this.toster.error(error.error.message)
      }
    })
  }


  // model opne and close 
  ModelFun(value: boolean) {
    this.modelStatus = value;
  }



}
