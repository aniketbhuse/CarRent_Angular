import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterModule, CommonModule],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
})
export class Layout {
  isMenuOpen = false;
  userName = '';

  constructor(private router: Router) {
    this.userName = (localStorage.getItem('userName') || '').trim();
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userData');
    localStorage.removeItem('userLoginResponse');
    this.userName = '';
    this.router.navigate(['/login']);
  }
}
