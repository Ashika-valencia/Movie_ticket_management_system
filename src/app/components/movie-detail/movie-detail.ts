import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common'; // ADDED Location
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth.service';
import { Movie } from '../../models/movie';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})
export class MovieDetailsComponent implements OnInit {
  movie: Movie | undefined;

  // Added 'public location' and 'private router'
  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    public location: Location,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movie = this.movieService.getMovieById(id);
  }

  // Added this function to fix the 'bookTickets' error
  bookTickets() {
    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth']);
      return;
    }
    if (this.movie) {
      this.router.navigate(['/seat-selection']); // the route defined in app.routes.ts is seat-selection
    }
  }
}