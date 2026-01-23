import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-seat-selection',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './seat-selection.html',
  styleUrls: ['./seat-selection.css']
})
export class SeatSelectionComponent {
  // Add these missing properties to fix TS2339
  rows: string[] = ['A', 'B', 'C', 'D', 'E'];
  cols: number[] = [1, 2, 3, 4, 5, 6, 7, 8];
  selectedSeats: string[] = [];
  seatPrice: number = 12;

  toggleSeat(row: string, col: number) {
    const seatId = `${row}${col}`;
    if (this.selectedSeats.includes(seatId)) {
      this.selectedSeats = this.selectedSeats.filter(s => s !== seatId);
    } else {
      this.selectedSeats.push(seatId);
    }
  }

  get totalAmount(): number {
    return this.selectedSeats.length * this.seatPrice;
  }
}