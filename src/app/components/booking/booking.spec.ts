import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private currentBooking: any = null;
  setBooking(data: any) { this.currentBooking = data; }
  getBooking() { return this.currentBooking; }
}