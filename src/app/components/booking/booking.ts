import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private currentBooking: any = null;

  setBooking(details: any) {
    this.currentBooking = details;
  }

  getBooking() {
    return this.currentBooking;
  }
}