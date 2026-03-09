import { Routes } from '@angular/router';
import { MovieListComponent } from './components/movie-list/movie-list';
import { MovieDetailsComponent } from './components/movie-detail/movie-detail';
import { SeatSelectionComponent } from './components/seat-selection/seat-selection';
import { PaymentModeComponent } from './components/payment-mode/payment-mode';
import { BookingSummaryComponent } from './components/booking/booking-summary';
import { AuthComponent } from './components/auth/auth';

export const routes: Routes = [
  { path: '', component: MovieListComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'movie/:id', component: MovieDetailsComponent },
  { path: 'seat-selection', component: SeatSelectionComponent },
  { path: 'payment', component: PaymentModeComponent },
  { path: 'success', component: BookingSummaryComponent }
];