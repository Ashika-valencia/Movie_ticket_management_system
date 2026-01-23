import { Injectable } from '@angular/core';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private movies: Movie[] = [
    {
      id: 1,
      title: 'John Wick: Chapter 4',
      genre: 'Action, Thriller',
      rating: 4.8,
      image: 'https://i.pinimg.com/736x/8d/e9/85/8de985fef18ab2e8f64f210cd61df0b1.jpg', // High-res image
      description: 'John Wick uncovers a path to defeating The High Table...',
      cast: ['Keanu Reeves', 'Donnie Yen'],
      director: 'Chad Stahelski',
      releaseDate: 'March 24, 2023',
      duration: '2h 51min'
    },
    {
      id: 2,
      title: 'Black Adam',
      genre: 'Action, Fantasy',
      rating: 4.2,
      image: 'https://i.pinimg.com/736x/27/dd/68/27dd682481543c0aade0ddb5b8472c6a.jpg',
      description: 'Nearly 5,000 years after he was bestowed with the almighty powers...',
      cast: ['Dwayne Johnson', 'Pierce Brosnan'],
      director: 'Jaume Collet-Serra',
      releaseDate: 'October 21, 2022',
      duration: '2h 5min'
    },
    {
      id: 3,
      title: 'Avatar: Way of Water',
      genre: 'Sci-Fi, Adventure',
      rating: 4.9,
      image: 'https://i.pinimg.com/736x/f7/ee/45/f7ee452d1c8695785587c93a0e03f27e.jpg',
      description: 'Jake Sully lives with his newfound family formed on the extrasolar moon...',
      cast: ['Sam Worthington', 'Zoe Saldaña'],
      director: 'James Cameron',
      releaseDate: 'December 16, 2022',
      duration: '3h 12min'
    }
  ];

  getMovies() { return this.movies; }
  getMovieById(id: number) { return this.movies.find(m => m.id === id); }
}