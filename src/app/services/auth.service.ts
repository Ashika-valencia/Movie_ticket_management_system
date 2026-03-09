import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: string;
  email: string;
  password: string;
  name: string;
  phone: string;
  location: string;
  bookings: Booking[];
}

export interface Booking {
  id: string;
  movieTitle: string;
  movieImage: string;
  seats: number[];
  totalPrice: number;
  date: string;
  paymentMethod: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUser = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUser.asObservable();

  private users: User[] = [];

  constructor() {
    this.loadUsers();
    this.loadCurrentUser();
  }

  private loadUsers() {
    const savedUsers = localStorage.getItem('users');
    this.users = savedUsers ? JSON.parse(savedUsers) : [];
  }

  private loadCurrentUser() {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      this.currentUser.next(JSON.parse(savedUser));
    }
  }

  private saveUsers() {
    localStorage.setItem('users', JSON.stringify(this.users));
  }

  private saveCurrentUser(user: User | null) {
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  }

  register(email: string, password: string, name: string, phone: string, location: string): boolean {
    // Check if user already exists
    if (this.users.find(u => u.email === email)) {
      alert('User with this email already exists!');
      return false;
    }

    const newUser: User = {
      id: Date.now().toString(),
      email,
      password,
      name,
      phone,
      location,
      bookings: []
    };

    this.users.push(newUser);
    this.saveUsers();
    this.currentUser.next(newUser);
    this.saveCurrentUser(newUser);
    return true;
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(u => u.email === email && u.password === password);
    if (user) {
      this.currentUser.next(user);
      this.saveCurrentUser(user);
      return true;
    }
    alert('Invalid email or password!');
    return false;
  }

  logout() {
    this.currentUser.next(null);
    this.saveCurrentUser(null);
  }

  getCurrentUser(): User | null {
    return this.currentUser.value;
  }

  addBooking(booking: Booking) {
    const user = this.currentUser.value;
    if (user) {
      const updatedUser = { ...user, bookings: [...user.bookings, booking] };
      // Update in users array
      const userIndex = this.users.findIndex(u => u.id === user.id);
      if (userIndex !== -1) {
        this.users[userIndex] = updatedUser;
      }
      this.saveUsers();
      this.currentUser.next(updatedUser);
      this.saveCurrentUser(updatedUser);
    }
  }

  getUserBookings(): Booking[] {
    const user = this.currentUser.value;
    return user ? user.bookings : [];
  }

  isLoggedIn(): boolean {
    return this.currentUser.value !== null;
  }
}