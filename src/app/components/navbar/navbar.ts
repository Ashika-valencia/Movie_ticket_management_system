import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon'; // Must import this!

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule], // Fixes the mat-icon error
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent {
  isDarkMode: boolean = true; // Fixes isDarkMode error

  toggleMode() { // Fixes toggleMode error
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('light-mode');
  }
}