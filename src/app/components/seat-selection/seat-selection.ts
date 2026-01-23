import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';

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
  pricePerSeat: number = 150; // This fixes the 'pricePerSeat' error

  constructor(private router: Router) {}

  ngOnInit() {
    for (let i = 1; i <= 48; i++) {
      this.seats.push({ id: i, status: 'available' });
    }
  }

  toggleSeat(seat: any) {
    if (this.selectedSeats.includes(seat.id)) {
      this.selectedSeats = this.selectedSeats.filter(id => id !== seat.id);
    } else {
      this.selectedSeats.push(seat.id);
    }
  }

  // This fixes the 'confirmBooking' error
  confirmBooking() {
    if (this.selectedSeats.length > 0) {
      this.router.navigate(['/success']); 
    }
  }
}