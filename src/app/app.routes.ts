import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Dashboard } from './dashboard/dashboard/dashboard';

export const routes: Routes = [

    { path: 'login', component: Login, title: 'Login' },
    {path:'dashbord', component:Dashboard, title:'Planify'},
    { path: '', redirectTo: "login", pathMatch: 'full' },

];
