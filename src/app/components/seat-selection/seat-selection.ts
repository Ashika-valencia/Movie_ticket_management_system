import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { Location } from '@angular/common';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './seat-selection.html',
  styleUrls: ['./seat-selection.css']
})
export class SeatSelectionComponent implements OnInit {
  seats: any[] = [];
  selectedSeats: number[] = [];
  pricePerSeat: number = 15; // Realistic ticket price

  constructor(private router: Router, private location: Location) {}

  ngOnInit() {
    // Generate 48 seats for the grid
    for (let i = 1; i <= 48; i++) {
      // Mock some seats as already occupied playfully
      const isOccupied = i === 12 || i === 15 || i === 23 || i === 24 || i === 31;
      this.seats.push({
        id: i,
        status: isOccupied ? 'occupied' : 'available'
      });
    }
  }

  toggleSeat(seat: any) {
    if (seat.status === 'occupied') return;

    const index = this.selectedSeats.indexOf(seat.id);
    if (index > -1) {
      this.selectedSeats.splice(index, 1);
    } else {
      this.selectedSeats.push(seat.id);
    }
  }

  confirmBooking() {
    if (this.selectedSeats.length > 0) {
      this.router.navigate(['/payment']);
    }
  }

  goBack() {
    this.location.back();
  }

  goHome() {
    this.router.navigate(['/']);
  }
}