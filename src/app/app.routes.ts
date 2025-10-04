import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';
import { NotfoundComponent } from './features/notfound/notfound.component';
import { Details } from './features/details/details';

export const routes: Routes = [

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: Dashboard, title: 'Dashboard page' },
    { path: 'details/:id', component: Details, title: 'Details page' },
    { path: '**', component: NotfoundComponent, title: 'not Found page' }
];
