import { Routes } from '@angular/router';

import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AssetsPageComponent } from './pages/assets-page/assets-page.component';
import { RemediationsPageComponent } from './pages/remediations-page/remediations-page.component';
import { FailedRulesPageComponent } from './pages/failed-rules-page/failed-rules-page.component';
import { RuleDetailsComponent } from './pages/rule-details/rule-details.component';
import { ExecutiveReportComponent } from './pages/executive-report/executive-report.component';
import { ProfileComponent } from './pages/profile/profile.component';

import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';
import { VulnerabilityIntelligenceComponent } from './pages/vulnerability-intelligence/vulnerability-intelligence.component';
import { AlertsComponent } from './pages/alerts/alerts.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

{
    path: '',
    component: DashboardComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST', 'EXECUTIVE_MANAGER']
    }
  },

  {
    path: 'assets',
    component: AssetsPageComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST']
    }
  },

  {
    path: 'failed-rules',
    component: FailedRulesPageComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST']
    }
  },

  {
    path: 'remediations',
    component: RemediationsPageComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST']
    }
  },

  {
    path: 'rules/:reportId',
    component: RuleDetailsComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST']
    }
  },

  {
    path: 'reports',
    component: ExecutiveReportComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST', 'EXECUTIVE_MANAGER']
    }
  },

  {
    path: 'profile',
    component: ProfileComponent,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['ADMIN', 'SECURITY_ANALYST', 'EXECUTIVE_MANAGER']
    }
  },
  {
  path: 'vulnerability-intelligence',
  component: VulnerabilityIntelligenceComponent,
  canActivate: [authGuard, roleGuard],
  data: {
    roles: ['ADMIN', 'SECURITY_ANALYST']
  }
},

{
  path: 'alerts',
  component: AlertsComponent,
  canActivate: [authGuard, roleGuard],
  data: { roles: ['ADMIN', 'SECURITY_ANALYST'] }
},

  { path: '**', redirectTo: '' }
];