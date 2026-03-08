import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { BookingService } from './booking'; // Look in the same folder
import { MatIconModule } from '@angular/material/icon'; // FIX: Add this

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule, MatIconModule, RouterModule], // FIX: Add MatIconModule here
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingSummaryComponent implements OnInit {
  bookingData: any;

  constructor(
    private bookingService: BookingService,
    public location: Location,
    private router: Router
  ) {}

  ngOnInit() {
    this.bookingData = this.bookingService.getBooking();
  }

  goBack() {
    this.location.back();
  }

  goHome() {
    this.router.navigate(['/']);
  }
}