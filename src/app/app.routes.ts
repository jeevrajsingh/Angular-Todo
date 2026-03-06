import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { authGuard } from './auth/auth-guard';
import { PageNotFound } from './dashboard/page-not-found/page-not-found';

export const routes: Routes = [

    { path: '', component: Login, title: 'Login' },
    { path: '', redirectTo: "", pathMatch: 'full' },
    { path: 'dashbord', component: Dashboard, title: 'Planify', canActivate: [authGuard] },

    { path: '**', component: PageNotFound, title: 'Page-not-found' }
];
