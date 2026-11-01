import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth.service';
import {
  AppUser,
  CreateUserRequest,
  UserManagementService
} from '../../services/user-management.service';
import {
  AuditLog,
  AuditLogService
} from '../../services/audit-log.service';

type SettingsSection =
  | 'profile'
  | 'users'
  | 'roles'
  | 'security'
  | 'system'
  | 'audit';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  activeSection: SettingsSection = 'profile';

  users: AppUser[] = [];
  usersLoading = false;
  usersErrorMessage = '';

  showAddUserForm = false;

  currentPassword = '';
  newPassword = '';
  confirmPassword = '';

  passwordLoading = false;
  passwordSuccessMessage = '';
  passwordErrorMessage = '';

  auditLogs: AuditLog[] = [];
  auditLoading = false;
  auditErrorMessage = '';

  newUser: CreateUserRequest = {
    fullName: '',
    email: '',
    password: '',
    role: 'SECURITY_ANALYST'
  };

  constructor(
    public authService: AuthService,
    private userManagementService: UserManagementService,
    private auditLogService: AuditLogService
  ) {}

  setSection(section: SettingsSection): void {
    this.activeSection = section;

    if (section === 'users' && this.authService.isAdmin()) {
      this.loadUsers();
    }

    if (section === 'audit' && this.authService.isAdmin()) {
      this.loadAuditLogs();
    }
  }

  loadUsers(): void {
    this.usersLoading = true;
    this.usersErrorMessage = '';

    this.userManagementService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.usersLoading = false;
      },
      error: () => {
        this.usersErrorMessage = 'Unable to load users.';
        this.usersLoading = false;
      }
    });
  }

  createUser(): void {
    this.userManagementService.createUser(this.newUser).subscribe({
      next: () => {
        this.showAddUserForm = false;
        this.newUser = {
          fullName: '',
          email: '',
          password: '',
          role: 'SECURITY_ANALYST'
        };
        this.loadUsers();
      },
      error: () => {
        this.usersErrorMessage = 'Unable to create user. Email may already exist.';
      }
    });
  }

  updateRole(user: AppUser, role: string): void {
    this.userManagementService.updateRole(user.id, role).subscribe({
      next: () => this.loadUsers(),
      error: () => this.usersErrorMessage = 'Unable to update user role.'
    });
  }

  toggleStatus(user: AppUser): void {
    this.userManagementService.updateStatus(user.id, !user.enabled).subscribe({
      next: () => this.loadUsers(),
      error: () => this.usersErrorMessage = 'Unable to update user status.'
    });
  }

  deleteUser(user: AppUser): void {
    const confirmed = confirm(`Delete user ${user.email}?`);

    if (!confirmed) {
      return;
    }

    this.userManagementService.deleteUser(user.id).subscribe({
      next: () => this.loadUsers(),
      error: () => this.usersErrorMessage = 'Unable to delete user.'
    });
  }

  isCurrentUser(user: AppUser): boolean {
  return this.authService.getUser()?.email === user.email;
}

changePassword(): void {
  this.passwordSuccessMessage = '';
  this.passwordErrorMessage = '';

  if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
    this.passwordErrorMessage = 'Please fill all password fields.';
    return;
  }

  if (this.newPassword !== this.confirmPassword) {
    this.passwordErrorMessage = 'New password and confirmation do not match.';
    return;
  }

  if (this.newPassword.length < 6) {
    this.passwordErrorMessage = 'New password must contain at least 6 characters.';
    return;
  }

  this.passwordLoading = true;

  this.authService.changePassword({
    currentPassword: this.currentPassword,
    newPassword: this.newPassword
  }).subscribe({
    next: () => {
      this.passwordLoading = false;
      this.passwordSuccessMessage = 'Password updated successfully.';
      this.currentPassword = '';
      this.newPassword = '';
      this.confirmPassword = '';
    },
    error: () => {
      this.passwordLoading = false;
      this.passwordErrorMessage = 'Unable to update password. Current password may be incorrect.';
    }
  });
}

loadAuditLogs(): void {
  this.auditLoading = true;
  this.auditErrorMessage = '';

  this.auditLogService.getRecentLogs().subscribe({
    next: (logs) => {
      this.auditLogs = logs;
      this.auditLoading = false;
    },
    error: () => {
      this.auditErrorMessage = 'Unable to load audit logs.';
      this.auditLoading = false;
    }
  });
}

formatAuditDate(value: string): string {
  return new Date(value).toLocaleString();
}

getActionLabel(action: string): string {
  return action
    .replaceAll('_', ' ')
    .toLowerCase()
    .replace(/\b\w/g, char => char.toUpperCase());
}

}