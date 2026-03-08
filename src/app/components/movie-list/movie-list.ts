import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatIconModule],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieListComponent implements OnInit {
  searchQuery: string = '';
  popularMovies: any[] = [];
  categories: string[] = ['All', 'Action', 'Comedy', 'Cartoon'];
  selectedCategory: string = 'All';

  constructor(private movieService: MovieService, private router: Router) {}

  ngOnInit() {
    this.popularMovies = this.movieService.getMovies();
  }

  get filteredMovies() {
    return this.popularMovies.filter(movie => 
      (this.selectedCategory === 'All' || movie.genre.includes(this.selectedCategory)) &&
      movie.title.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  goToDetails(id: number) {
    this.router.navigate(['/movie', id]);
  }

  /**
   * Handler used when a poster fails to load.  Default placeholder
   * is located under `src/assets/images/placeholder.png` (you can
   * drop any image there).
   */
  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'assets/images/placeholder.png';
  }
}