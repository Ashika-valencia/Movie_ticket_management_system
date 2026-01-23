import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <nav class="navbar">
      🎬 Ticket Flicks
      <button class="theme-btn" (click)="toggleTheme()">🌗</button>
    </nav>

    <router-outlet></router-outlet>
  `,
  styles: [`
    .navbar {
      background: #000;
      color: #fff;
      padding: 16px;
      font-size: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .theme-btn {
      background: none;
      border: none;
      font-size: 22px;
      cursor: pointer;
      color: white;
    }
  `]
})
export class AppComponent {

  toggleTheme() {
    document.body.classList.toggle('dark');
  }

}
