import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingService } from './booking'; // Look in the same folder
import { MatIconModule } from '@angular/material/icon'; // FIX: Add this

@Component({
  selector: 'app-booking-summary',
  standalone: true,
  imports: [CommonModule, MatIconModule], // FIX: Add MatIconModule here
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingSummaryComponent implements OnInit {
  bookingData: any;

  constructor(private bookingService: BookingService) {}

  ngOnInit() {
    this.bookingData = this.bookingService.getBooking();
  }
}