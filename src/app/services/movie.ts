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
      image: 'https://fineartfrance.com/cdn/shop/products/Sd433e970c1aa4fd5b5c60cae908545adM_2048x.jpg?v=1680799994.jpg',
      description: 'John Wick uncovers a path to defeating The High Table. With their power waning, John may find a way to bring an end to the conflict.',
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
      image: 'https://movieposterhub.com/cdn/shop/files/BLACKADAM_8d609223-b263-4cde-a958-f86c1982408d.jpg?v=1706760766&width=600.jpg',
      description: 'Nearly 5,000 years after he was bestowed with the almighty powers of the Egyptian gods, Black Adam is released from his earthly tomb.',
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
      image: 'https://m.media-amazon.com/images/I/91TgRE4J4QL._AC_UF894,1000_QL80_.jpg',
      description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started.',
      cast: ['Sam Worthington', 'Zoe Saldaña'],
      director: 'James Cameron',
      releaseDate: 'December 16, 2022',
      duration: '3h 12min'
    },
    {
      id: 4,
      title: 'Zootopia 2',
      genre: 'Cartoon, Comedy',
      rating: 4.7,
      image: 'https://cdn.district.in/movies-assets/images/cinema/Zootopia-2--Gallery-754776c0-361b-11f0-b426-a50671acfc24.jpg',
      description: 'In a city of anthropomorphic animals, a rookie bunny cop and a cynical con artist fox must work together to uncover a conspiracy.',
      cast: ['Ginnifer Goodwin', 'Jason Bateman'],
      director: 'Byron Howard, Rich Moore',
      releaseDate: 'March 4, 2016',
      duration: '1h 48min'
    },
    {
      id: 5,
      title: 'Deadpool & Wolverine',
      genre: 'Action, Comedy',
      rating: 4.8,
      image: 'https://m.media-amazon.com/images/I/71mdXDSD0EL.jpg',
      description: 'A listless Wade Wilson toils away in civilian life. His days as the morally flexible mercenary, Deadpool, behind him.',
      cast: ['Ryan Reynolds', 'Hugh Jackman'],
      director: 'Shawn Levy',
      releaseDate: 'July 26, 2024',
      duration: '2h 7min'
    },
    {
      id: 6,
      title: 'The Super Mario Bros. Movie',
      genre: 'Cartoon, Adventure',
      rating: 4.6,
      image: 'https://images-cdn.ubuy.co.in/660d70aaba3a0770be5567de-the-super-mario-bros-movie-mushroom.jpg',
      description: 'A plumber named Mario travels through an underground labyrinth with his brother, Luigi, trying to save a captured princess.',
      cast: ['Chris Pratt', 'Anya Taylor-Joy'],
      director: 'Aaron Horvath, Michael Jelenic',
      releaseDate: 'April 5, 2023',
      duration: '1h 32min'
    },
    {
      id: 7,
      title: 'Dune: Part Two',
      genre: 'Action, Sci-Fi',
      rating: 4.9,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfxpGsxrBkwPDGtdFkRmktOzfNcY1Xq_2mRQ&s.jpg',
      description: 'Paul Atreides unites with Chani and the Fremen while acting out a war of revenge against the conspirators who destroyed his family.',
      cast: ['Timothée Chalamet', 'Zendaya'],
      director: 'Denis Villeneuve',
      releaseDate: 'March 1, 2024',
      duration: '2h 46min'
    },
    {
      id: 8,
      title: 'Spider-Man: Across the Spider-Verse',
      genre: 'Cartoon, Action',
      rating: 4.9,
      image: 'https://www.sonypictures.com/sites/default/files/styles/max_860x460/public/title-key-art/DP_7175931_SPIDER-MANACROSSTHESPIDER-VERSE_2000x3000_HEDkRedShadowKeyArt_0.jpg?itok=s2TYTVJ1.jpg',
      description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
      cast: ['Shameik Moore', 'Hailee Steinfeld'],
      director: 'Joaquim Dos Santos, Kemp Powers',
      releaseDate: 'June 2, 2023',
      duration: '2h 20min'
    },
    {
      id: 9,
      title: 'Barbie',
      genre: 'Comedy, Fantasy',
      rating: 4.7,
      image: 'https://images-cdn.ubuy.co.in/660f9e73afccd7049644a2bc-poster-2023-movie-posters-prints-bedroom.jpg',
      description: 'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.',
      cast: ['Margot Robbie', 'Ryan Gosling'],
      director: 'Greta Gerwig',
      releaseDate: 'July 21, 2023',
      duration: '1h 54min'
    },
    {
      id: 10,
      title: 'Oppenheimer',
      genre: 'Action, Drama',
      rating: 4.9,
      image: 'https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg',
      description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb during World War II.',
      cast: ['Cillian Murphy', 'Emily Blunt'],
      director: 'Christopher Nolan',
      releaseDate: 'July 21, 2023',
      duration: '3h'
    },
    {
      id: 11,
      title: 'Insidious: The Red Door',
      genre: 'Action, Horror',
      rating: 4.5,
      image: 'https://cdn.displate.com/artwork/857x1200/2024-10-20/9d2edf87-c18a-4ef6-9c97-db5eaa281e4e.jpg',
      description: 'Faced with manifestations of evil and an endless barrier, a team of paranormal investigators must set their differences aside.',
      cast: ['Patrick Wilson', 'Ty Simpkins'],
      director: 'Patrick Wilson',
      releaseDate: 'July 7, 2023',
      duration: '1h 47min'
    },
    {
      id: 12,
      title: 'Elemental',
      genre: 'Cartoon, Adventure',
      rating: 4.6,
      image: 'https://www.reforme.net/wp-content/uploads/2023/06/Affiche_Elementaire-e1687259420415.jpg',
      description: 'In a world of elemental magic, Ember and Wade must work together to save a city.',
      cast: ['Leah Lewis', 'Mamoudou Athie'],
      director: 'Peter Sohn',
      releaseDate: 'June 14, 2023',
      duration: '1h 36min'
    },
    {
      id: 13,
      title: 'Fast X: Part 2',
      genre: 'Action, Adventure',
      rating: 4.5,
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs4tvOUykACnMPeWil0NueiW0sDPlkaH1vyA&s.jpg',
      description: 'Dom Toretto and his crew join forces to battle the most skilled assassin and high-performance driver.',
      cast: ['Vin Diesel', 'Jason Momoa'],
      director: 'Louis Leterrier',
      releaseDate: 'June 28, 2023',
      duration: '2h 25min'
    },
    {
      id: 14,
      title: 'The Little Mermaid',
      genre: 'Adventure, Comedy',
      rating: 4.4,
      image: 'https://m.media-amazon.com/images/I/41hwTAjMjZL.jpg',
      description: 'The young and beautiful mermaid Ariel is fascinated with the world of people, despite the disapproval of her father.',
      cast: ['Halle Bailey', 'Jonah Hauer-King'],
      director: 'Rob Marshall',
      releaseDate: 'May 26, 2023',
      duration: '2h 15min'
    },
    {
      id: 15,
      title: 'Mission: Impossible - Dead Reckoning',
      genre: 'Action, Thriller',
      rating: 4.8,
      image: 'https://m.media-amazon.com/images/I/81f+qAzxn2L.jpg',
      description: 'An undercover agent gets entangled between the dark operations of two governments and a vengeful madman.',
      cast: ['Tom Cruise', 'Hayley Atwell'],
      director: 'Christopher McQuarrie',
      releaseDate: 'July 14, 2023',
      duration: '2h 43min'
    },
    {
      id: 16,
      title: 'Killers of the Flower Moon',
      genre: 'Action, Crime',
      rating: 4.7,
      image: 'https://image.tmdb.org/t/p/original/pi0kmFJAEcHpTjqITHPFUic9omf.jpg',
      description: 'When oil is discovered beneath their land, the Osage people are killed off one by one - the subject of an F.B.I investigation.',
      cast: ['Leonardo DiCaprio', 'Robert De Niro'],
      director: 'Martin Scorsese',
      releaseDate: 'October 20, 2023',
      duration: '3h 26min'
    }
  ];

  getMovies() { return this.movies; }
  getMovieById(id: number) { return this.movies.find(m => m.id === id); }
}