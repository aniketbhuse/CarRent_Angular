import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../service/user/user';
import { User } from '../../Model/interface/user.model';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})

export class Login implements OnInit  {
users: User[] = [];

user: User = {
  first_Name: '',
  last_Name: '',
  email: '',
  phone_Number: '',
  password: '',
  isActive: true,
  gender: '',
  role_Id: 2,
  createdAt: new Date(),
  updatedAt: new Date()
};

isBusy = false;
error: string | null = null;

constructor(private userService: UserService, private router: Router) {}

ngOnInit(): void {
  this.loadUsers();
}

  loadUsers() {
    debugger;
    this.userService.getAllUsers().subscribe(res => {
      this.users = res;
      console.log(res);
    });
  }

  onSubmit() {
    this.error = null;
    this.isBusy = true;

    this.userService.createUser(this.user).subscribe({
      next: () => {
        this.isBusy = false;
        alert('User Created Successfully');
        this.loadUsers();
        this.resetForm();
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.isBusy = false;
        console.error('User create error', err);
        alert('Could not create user. Please try again.');
      },
    });
  }

  editUser(user: User) {
    this.user = { ...user };
  }

  updateUser() {
    if (this.user.id) {
      this.userService.updateUser(this.user.id, this.user).subscribe(() => {
        alert("User Updated");
        this.loadUsers();
        this.resetForm();
      });
    }
  }

  deleteUser(id?: number) {
    if (id) {
      this.userService.deleteUser(id).subscribe(() => {
        alert("User Deleted");
        this.loadUsers();
      });
    }
  }

  resetForm() {
    this.user = {
      first_Name: '',
      last_Name: '',
      email: '',
      phone_Number: '',
      password: '',
      isActive: true,
      gender: '',
      role_Id: 2,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }
 
  goToSignup(): void {
    this.router.navigate(['/signup']);
  }

}
