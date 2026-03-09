import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, MatIconModule, FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class AuthComponent {
  isLogin: boolean = true;

  loginForm = {
    email: '',
    password: ''
  };

  registerForm = {
    name: '',
    email: '',
    phone: '',
    location: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  toggleForm() {
    this.isLogin = !this.isLogin;
  }

  handleLogin() {
    if (this.authService.login(this.loginForm.email, this.loginForm.password)) {
      this.router.navigate(['/']);
    }
  }

  handleRegister() {
    if (this.authService.register(
      this.registerForm.email,
      this.registerForm.password,
      this.registerForm.name,
      this.registerForm.phone,
      this.registerForm.location
    )) {
      this.router.navigate(['/']);
    }
  }
}