import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { RuleDetailsComponent } from './pages/rule-details/rule-details.component';

export const routes: Routes = [
  {
    path: '',
    component: DashboardComponent
  },
  {
    path: 'rules/:reportId',
    component: RuleDetailsComponent
  },
  {
    path: '**',
    redirectTo: ''
  }
];