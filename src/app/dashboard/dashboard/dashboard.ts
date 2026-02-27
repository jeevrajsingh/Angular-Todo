import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

  modelStatus: boolean = false;

  ModelFun(value: boolean) {
    this.modelStatus = value;
  }
}
